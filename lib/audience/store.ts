import { createHash, randomUUID } from 'node:crypto';
import { BlobNotFoundError, get, head, put } from '@vercel/blob';
import { PollingQueueClient } from '@vercel/queue';
import { active, local } from './access';
import { dayOf, shift, type Count, type Stats } from './model';

type Entry = Count & { key: string };
type Archive = Stats & { seen: Record<string, string> };
const filename = 'obvious/audience-v1.json';
const topic = 'obvious-audience-v1';
const queue = () =>
  new PollingQueueClient({ region: 'cdg1', deploymentId: null, telemetry: { isEnabled: false } });
const empty = (): Archive => ({ daily: {}, seen: {}, latest: '', since: '2026-12-17' });
const fingerprint = (s: string) => createHash('sha256').update(s).digest('base64url').slice(0, 22);
// Only for the local acceptance tests. Production never falls back to local disk.
const dev = globalThis as typeof globalThis & { obviousFixture?: Archive };
export function apply(db: Archive, entries: Entry[], today = dayOf()) {
  const cutoff = shift(today, -729),
    expire = shift(today, -4);
  for (const d of Object.keys(db.daily)) if (d < cutoff) delete db.daily[d];
  for (const [key, d] of Object.entries(db.seen)) if (d < expire) delete db.seen[key];
  for (const e of entries) {
    if (e.day < cutoff || e.day > today || db.seen[e.key]) continue;
    db.seen[e.key] = e.day;
    const day = (db.daily[e.day] ??= {});
    for (const key of e.keys) day[key] = (day[key] || 0) + 1;
    db.latest = new Date().toISOString();
  }
  return db;
}
async function load(read = get) {
  const current = await read(filename, {
    access: 'private',
    useCache: false,
    headers: { 'Accept-Encoding': 'identity' },
  });
  if (!current) return null;
  if (current.statusCode !== 200) throw Error('Storage unavailable');
  const state = (await new Response(current.stream).json()) as Archive;
  if (!state.daily || !state.seen) throw Error('Invalid archive');
  return state;
}
async function commit(entries: Entry[]) {
  if (local) {
    apply((dev.obviousFixture ??= empty()), entries);
    return;
  }
  return writeBatch(entries);
}
// Read the storage validator *before* reading the latest bytes. The ETag of
// a compressed HTTP representation isn't necessarily the storage ETag.
// If another writer commits during either read, ifMatch rejects our write.
export async function writeBatch(entries: Entry[], io = { head, get, put }) {
  for (let i = 0; i < 4; i++) {
    try {
      const meta = await io.head(filename).catch((err: unknown) => {
        if (err instanceof BlobNotFoundError) return null;
        throw err;
      });
      if (meta && !meta.etag) throw Error('Missing storage ETag');
      const state = meta ? await load(io.get) : empty();
      if (!state) throw Error('Archive changed during read: conflict');
      if (entries.every((entry) => state.seen[entry.key])) return;
      const data = apply(state, entries);
      await io.put(filename, JSON.stringify(data), {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: !!meta,
        ...(meta ? { ifMatch: meta.etag } : {}),
      });
      return;
    } catch (err) {
      if (
        i === 3 ||
        !(err instanceof Error) ||
        !/precondition|already exists|conflict|etag/i.test(err.name + err.message)
      )
        throw err;
      await new Promise((r) => setTimeout(r, 60 * (i + 1) + Math.random() * 100));
    }
  }
}
// A random delivery key prevents a queue redelivery from inflating the numbers.
// Confirmed enquiries use a digest of the mail provider's receipt instead.
export async function collect(input: Count, receipt?: string) {
  if (!active) return;
  const entry = { ...input, key: fingerprint(receipt ? 'confirmed/' + receipt : randomUUID()) };
  if (local) return commit([entry]);
  try {
    await queue().send(topic, entry, { retentionSeconds: 259200 });
  } catch {
    // Preserve counts on platforms where polling queues are unavailable.
    await commit([entry]);
  }
}
type Poll = (onItem: (x: Entry) => Promise<void>) => Promise<unknown>;
// Each receive leases a single message. Resolve the handlers (acknowledgements)
// only after the combined write succeeds. A failed write is safe to redeliver.
export async function drainBatch(poll: Poll, save: (items: Entry[]) => Promise<void>, count = 16) {
  const entries: Entry[] = [];
  let left = count;
  let finish!: () => void;
  const ready = new Promise<void>((resolve) => {
    finish = resolve;
  });
  const saved = ready.then(() => (entries.length ? save(entries) : undefined));
  const done = () => {
    if (--left === 0) finish();
  };
  const jobs = Array.from({ length: count }, async () => {
    let found = false;
    try {
      await poll(async (item) => {
        found = true;
        entries.push(item);
        done();
        await saved;
      });
    } finally {
      if (!found) done();
    }
  });
  const outcomes = await Promise.allSettled(jobs);
  await saved;
  if (outcomes.some((x) => x.status === 'rejected')) throw Error('Collection temporarily delayed');
  return entries.length;
}
async function drain(seconds: number) {
  if (local) return false;
  const limit = Date.now() + seconds * 1000;
  const client = queue();
  const poll: Poll = (handler) =>
    client.receive<Entry>(topic, 'obvious-stats', handler, { limit: 1, visibilityTimeoutSeconds: 80 });
  // One write per group of concurrent leases, including at the end of a partial batch.
  let processed = 0;
  do {
    const count = await drainBatch(poll, commit);
    if (!count) return false;
    processed += count;
  } while (Date.now() < limit && processed < 3200);
  return true;
}
export async function report(cron = false): Promise<Stats> {
  let pending = false,
    delayed = false;
  try {
    pending = await drain(cron ? 45 : 9);
  } catch (error) {
    delayed = true;
    // Restrict logs to a fixed error category. Never log access tokens or data.
    const message = error instanceof Error ? error.message : '';
    const category = /etag|precondition|already exists|conflict/i.test(message)
      ? 'version'
      : /collection temporarily delayed/i.test(message)
        ? 'queue'
        : /access|permission|forbidden|unauthorized/i.test(message)
          ? 'access'
          : 'storage';
    console.warn('Audience aggregation delayed', category);
  }
  const { daily, since, latest } = (local ? dev.obviousFixture : await load()) ?? empty();
  return { daily, since, latest, pending, delayed };
}
