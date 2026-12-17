const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildSync } = require('esbuild');
const fs = require('node:fs');
fs.mkdirSync('.sites-runtime/tests', { recursive: true });
process.env.AUDIENCE_LOCAL = '1';
delete process.env.VERCEL;
function load(entry) {
  const file = '.sites-runtime/tests/audience-' + entry + '.cjs';
  buildSync({
    entryPoints: ['lib/audience/' + entry + '.ts'],
    platform: 'node',
    bundle: true,
    format: 'cjs',
    outfile: file,
  });
  return require('../' + file);
}
const { compileEvent, confirmed, period, shift, dayOf, percentile, classify } = load('model');
const { apply, drainBatch, writeBatch } = load('store');
const { hasSession, check, sign } = load('access');
test('one valid performance reading per metric and document, including zero and after tab restores', () => {
  const { firstMeasurement } = load('browser');
  const values = [];
  const cls = firstMeasurement((v) => values.push(['CLS', v]));
  const inp = firstMeasurement((v) => values.push(['INP', v]));
  for (const value of [NaN, -1, 0, 0.1, 0.1, 0.2]) cls({ value });
  for (const value of [Infinity, 75, 96, 89]) inp({ value });
  firstMeasurement((v) => values.push(['CLS', v]))({ value: 0.01 });
  assert.deepEqual(values, [['CLS', 0], ['INP', 75], ['CLS', 0.01]]);
});
test('a later opt-in enables the tag once with a clean URL and no automatic pageview', () => {
  const { runInNewContext } = require('node:vm');
  const js = buildSync({
    entryPoints: ['lib/audience/browser.ts'],
    platform: 'browser',
    bundle: true,
    format: 'iife',
    globalName: 'tracker',
    write: false,
  }).outputFiles[0].text;
  const scripts = [], events = [], jar = new Map(), win = {};
  const doc = {
    referrer: 'https://example.org/referrer?token=private',
    get cookie() { return [...jar].map(([k, v]) => k + '=' + v).join('; '); },
    set cookie(s) {
      const [k, v] = s.split(';')[0].split('=');
      if (v) jar.set(k, v);
      else jar.delete(k);
    },
    createElement() { return {}; },
    head: { appendChild(s) { scripts.push(s.src); } },
    addEventListener() {},
    removeEventListener() {},
  };
  const url = new URL('https://obvious-experiences.com/fr/contact?name=private');
  const api = runInNewContext(js + '\ntracker', {
    document: doc, window: win, location: url, URL, URLSearchParams, innerWidth: 1200,
    fetch: async (_, options) => events.push(options.body),
  });
  api.preference(false);
  api.observe();
  assert.equal(scripts.length, 0);
  assert.equal(events.length, 0);
  api.preference(true);
  api.observe();
  assert.equal(scripts.length, 1);
  assert.ok(!win['ga-disable-G-ZDRK510PVL']);
  const calls = win.dataLayer.map((args) => Array.from(args));
  assert.equal(calls.filter(([kind, name]) => kind === 'event' && name === 'page_view').length, 1);
  const defaults = calls.find(([kind]) => kind === 'set')[1];
  assert.ok(calls.findIndex(([k]) => k === 'set') < calls.findIndex(([k]) => k === 'js'));
  for (const settings of [defaults, calls.find(([kind]) => kind === 'config')[2]]) {
    assert.equal(settings.page_location, 'https://obvious-experiences.com/fr/contact');
    assert.equal(settings.page_referrer, 'https://example.org/');
    assert.equal(settings.send_page_view, false);
  }
  assert.ok(!JSON.stringify([calls, events]).includes('private'));
});
const day = '2026-12-17';
const view = {
  action: 'view',
  source: 'ChatGPT',
  visit: true,
  first: true,
  device: 'mobile',
  path: '/fr/portal',
};
test('collect only known events on 22 routes, reject form answers, raw URLs and forged confirmations', () => {
  const e = compileEvent(view, 'FR', day);
  assert.deepEqual(e, {
    day,
    keys: [
      'views',
      'path:/fr/portal',
      'language:fr',
      'visitors',
      'visits',
      'source:ChatGPT',
      'device:mobile',
      'country:FR',
      'product',
      'product:portal',
    ],
  });
  for (const patch of [
    { action: 'sent' },
    { action: '__proto__' },
    { path: '/admin' },
    { path: '/fr/?email=test@example.org' },
    { path: '/fr/customer' },
    { contact: 'test@example.org' },
    { source: 'x' },
    { action: 'review' },
    { device: 'unknown' },
    { visit: false },
  ])
    assert.equal(compileEvent({ ...view, ...patch }, 'FR'), null);
});
test('Google, social, IA, campaign and unknown referrals stay distinct', () => {
  assert.equal(classify('', 'chatgpt.com'), 'ChatGPT');
  assert.equal(classify('www.google.fr', null), 'Google');
  assert.equal(classify('gemini.google.com', null), 'Gemini');
  assert.equal(classify('l.instagram.com', null), 'Instagram');
  assert.equal(classify('sub.claude.ai', null), 'Claude');
  assert.equal(classify('claude.ai.foo.net', null), 'Autre');
  assert.equal(classify('', null), 'Direct');
});
test('only one confirmed request for multiple offers, no email contents retained', () => {
  assert.deepEqual(confirmed(['fresques', 'portal', 'other'], 'fr', 'Google', day).keys, [
    'sent',
    'sentLang:fr',
    'sentSource:Google',
    'sent:portal',
    'sent:fresques',
  ]);
});
test('daily counting deduplicates redelivery and clips history', () => {
  const e = { ...compileEvent(view, null, day), key: 'k' };
  const db = { daily: { '2021-08-03': {} }, seen: { stale: '2025-01-02' }, latest: '', since: day };
  apply(db, [e, e], day);
  assert.equal(db.daily[day].views, 1);
  assert.equal(db.daily[day]['country:ZZ'], 1);
  assert.equal(db.daily['2021-08-03'], undefined);
  assert.equal(db.seen.stale, undefined);
  assert.equal(period(db.daily, day, 7).total.visits, 1);
  assert.equal(period(db.daily, shift(day, -1), 7).total.visits, undefined);
  assert.equal(dayOf(new Date('2026-06-03T22:30Z')), '2026-06-04');
});
test('storage writes use the original version, refresh after conflict and deduplicate on redelivery', async () => {
  const date = dayOf();
  let state = { daily: { [date]: { visits: 1 } }, seen: {}, since: date, latest: '' };
  let calls = 0, version = '"storage-v1"';
  const io = {
    head: async () => ({ etag: version }),
    get: async (_, opts) => {
      assert.equal(opts.useCache, false);
      return { statusCode: 200, stream: JSON.stringify(state), blob: { etag: 'W/"compressed"' } };
    },
    put: async (_, value, opts) => {
      assert.equal(opts.ifMatch, version);
      assert.equal(opts.allowOverwrite, true);
      assert.equal(opts.access, 'private');
      if (++calls === 1) {
        state.daily[date].visits++;
        version = '"storage-v2"';
        throw Error('Precondition failed');
      }
      state = JSON.parse(value);
    },
  };
  const batch = [{ day: date, keys: ['visits'], key: 'new-request' }];
  await writeBatch(batch, io);
  await writeBatch(batch, io);
  assert.equal(state.daily[date].visits, 3);
  assert.equal(calls, 2);
});
test('batches acknowledge only after a successful archive write', async () => {
  let received = 0,
    saved = false;
  const n = await drainBatch(
    async (push) => {
      if (received++ % 2 === 0) {
        await push({});
        assert.ok(saved);
      }
    },
    async (entries) => {
      assert.equal(entries.length, 8);
      saved = true;
    },
  );
  assert.equal(n, 8);
  await assert.rejects(
    drainBatch(
      async (push) => await push({}),
      async () => {
        throw Error('storage');
      },
      3,
    ),
    /storage/,
  );
  assert.equal(
    await drainBatch(
      async () => undefined,
      () => assert.fail(),
    ),
    0,
  );
});
test('p75 measured in bands and no fake zeros without samples', () => {
  assert.equal(percentile({}, 'CLS'), null);
  assert.equal(percentile({ 'LCP:3': 2, 'LCP:4': 1, 'LCP:6': 1 }, 'LCP').value, 400);
});
test('private session denies missing secrets, alteration and expired signatures', () => {
  const key = require('node:crypto').randomBytes(32).toString('hex');
  delete process.env.OBVIOUS_STATS_KEY;
  assert.equal(check(''), false);
  process.env.OBVIOUS_STATS_KEY = key;
  const request = (value) => ({ cookies: { get: () => ({ value }) } });
  const valid = sign(Date.now() + 9000);
  assert.equal(hasSession(request(valid)), true);
  assert.equal(hasSession(request(valid + 'x')), false);
  assert.equal(hasSession(request(sign(Date.now() - 10))), false);
  assert.equal(check(key.slice(1)), false);
});
