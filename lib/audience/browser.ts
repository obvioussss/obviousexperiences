import { classify, dayOf, items, pages, sources, type Action, type Source } from './model';
const ga = 'G-ZDRK510PVL';
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
  'ga-disable-G-ZDRK510PVL'?: boolean;
};
const state = () => window as AnalyticsWindow;
export function choice() {
  try {
    return read('obv_stats');
  } catch {
    return '';
  }
}
function read(k: string) {
  return (
    document.cookie
      .split('; ')
      .find((x) => x.startsWith(k + '='))
      ?.slice(k.length + 1) || ''
  );
}
function write(k: string, v: string, seconds: number) {
  document.cookie =
    k +
    '=' +
    v +
    '; Path=/; Max-Age=' +
    seconds +
    '; SameSite=Lax' +
    (location.protocol === 'https:' ? '; Secure' : '');
}
function source() {
  try {
    return sources[Number(read('obv_channel') || '-1')] || 'Direct';
  } catch {
    return 'Direct';
  }
}
function allowed() {
  return (
    choice() === 'yes' &&
    (location.hostname === 'obvious-experiences.com' ||
      location.hostname === '127.0.0.1' ||
      location.hostname === 'localhost')
  );
}
const eventNames = {
  view: 'page_view',
  start: 'form_start',
  review: 'enquiry_review',
  error: 'enquiry_error',
  play: 'video_start',
  half: 'video_half',
  end: 'video_90',
  LCP: 'lcp',
  INP: 'inp',
  CLS: 'cls',
  sent: 'generate_lead',
};
function record(action: Action | 'sent', extra: Record<string, string | boolean | number> = {}) {
  if (!allowed()) return;
  const path = location.pathname;
  if (!/^\/(fr|en)(?:\/|$)/.test(path) || !pages.includes(path.slice(4))) return;
  if (action !== 'sent') {
    const body = JSON.stringify({ action, path, source: source(), ...extra });
    void fetch('/api/audience', {
      method: 'POST',
      keepalive: true,
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      body,
    }).catch(() => {});
  }
  if (action === 'CLS' || action === 'INP' || action === 'LCP') return;
  const data: Record<string, string> = {
    send_to: ga,
    site_language: path.slice(1, 3),
    page_location: location.origin + path,
    traffic_group: source(),
  };
  const exp = path.slice(4);
  if (items.some((p) => p === exp)) data.experience = exp;
  state().gtag?.('event', eventNames[action], data);
}
const started = new Set<string>();
export function formEvent(action: 'start' | 'review' | 'error' | 'sent') {
  try {
    if (!allowed() || started.has(action)) return;
    if (action === 'review' || action === 'sent') formEvent('start');
    if (action !== 'error') started.add(action);
    record(action);
  } catch {
    /* Measurement must never block the enquiry. */
  }
}
export function preference(accept: boolean) {
  try {
    write('obv_stats', accept ? 'yes' : 'no', 15552000);
    if (!accept) {
      // Only stop a loaded tag. A first refusal must not disable later consent.
      if (state().gtag) state()['ga-disable-G-ZDRK510PVL'] = true;
      for (const name of ['obv_day', 'obv_channel', '_ga', '_ga_' + ga.slice(2)]) {
        write(name, '', 0);
        if (name.startsWith('_ga'))
          document.cookie =
            name + '=; Domain=obvious-experiences.com; Max-Age=0; Path=/; Secure; SameSite=Lax';
      }
      if (state().gtag) location.reload();
    }
  } catch {
    /* A browser that suppresses cookies stays opted out. */
  }
}
function startGoogle(ref: string) {
  if (location.hostname !== 'obvious-experiences.com' || state().gtag) return;
  const w = state();
  w.dataLayer = [];
  // gtag.js consumes Arguments objects, not a JSON event list.
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_personalization: 'denied',
    ad_user_data: 'denied',
    analytics_storage: 'granted',
  });
  const defaults = {
    send_page_view: false,
    page_location: location.origin + location.pathname,
    page_referrer: ref,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  };
  w.gtag('set', defaults);
  w.gtag('js', new Date());
  w.gtag('config', ga, {
    ...defaults,
    cookie_expires: 15552000,
    cookie_update: false,
    cookie_flags: 'SameSite=Lax;Secure',
  });
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga;
  document.head.appendChild(script);
}
let current = '',
  vitals = false;
// The same document can be hidden and restored repeatedly. Repeated samples
// would give that document disproportionate weight in the daily percentiles.
export function firstMeasurement(send: (value: number) => void) {
  let recorded = false;
  return ({ value }: { value: number }) => {
    if (recorded || !Number.isFinite(value) || value < 0) return;
    recorded = true;
    send(value);
  };
}
export function observe() {
  if (!allowed()) return;
  const path = location.pathname;
  if (!pages.includes(path.slice(4)) || !/^\/(fr|en)(?:\/|$)/.test(path)) return;
  let host = '',
    ref = '';
  try {
    const u = new URL(document.referrer);
    if (u.protocol === 'https:' || u.protocol === 'http:') {
      ref = u.origin + '/';
      if (u.hostname !== location.hostname) host = u.hostname;
    }
  } catch {}
  const utm = new URLSearchParams(location.search).get('utm_source');
  const first = read('obv_day') !== dayOf();
  const visit = first || !read('obv_channel') || !!host || !!utm;
  const from: Source = visit ? classify(host, utm) : source();
  write('obv_channel', String(sources.indexOf(from)), 1800);
  write('obv_day', dayOf(), 86400);
  startGoogle(ref);
  if (current !== path) {
    current = path;
    record('view', {
      first,
      visit,
      device: innerWidth < 768 ? 'mobile' : innerWidth < 1100 ? 'tablet' : 'desktop',
    });
  }
  if (!vitals) {
    vitals = true;
    void import('web-vitals')
      .then(({ onLCP, onCLS, onINP }) => {
        onLCP(firstMeasurement((value) => record('LCP', { value })));
        onCLS(firstMeasurement((value) => record('CLS', { value })));
        onINP(firstMeasurement((value) => record('INP', { value })));
      })
      .catch(() => {});
  }
  const seen = new WeakMap<HTMLVideoElement, Set<Action>>();
  function video(event: Event) {
    const v = event.target;
    if (
      !allowed() ||
      !(v instanceof HTMLVideoElement) ||
      document.hidden ||
      !items.some((p) => p === path.slice(4))
    )
      return;
    const r = v.getBoundingClientRect();
    if (
      r.bottom < 1 ||
      r.top >= innerHeight ||
      r.right < 1 ||
      r.left >= innerWidth ||
      !v.videoWidth ||
      !v.duration ||
      !Number.isFinite(v.duration)
    )
      return;
    const done = seen.get(v) || new Set<Action>();
    seen.set(v, done);
    const mark = (k: Action) => {
      if (!done.has(k)) {
        done.add(k);
        record(k);
      }
    };
    let seconds = 0;
    for (let i = 0; i < v.played.length; i++) seconds += v.played.end(i) - v.played.start(i);
    if (seconds < 0.25) return;
    mark('play');
    if (seconds >= v.duration * 0.5) mark('half');
    if (seconds >= v.duration * 0.9) mark('end');
  }
  document.addEventListener('timeupdate', video, true);
  return () => document.removeEventListener('timeupdate', video, true);
}
