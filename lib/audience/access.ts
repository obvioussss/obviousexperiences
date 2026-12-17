import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
export const cookie = 'obv_admin';
export const duration = 60 * 60 * 12;
export const local = process.env.AUDIENCE_LOCAL === '1' && !process.env.VERCEL;
export const active = local || process.env.VERCEL_ENV === 'production';
export const privateHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
};
export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: privateHeaders });
}
function same(a: string, b: string) {
  const hash = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(hash(a), hash(b));
}
export function check(value: unknown, key = process.env.OBVIOUS_STATS_KEY) {
  return active && typeof value === 'string' && !!key && key.length >= 32 && same(value, key);
}
export function sign(until: number) {
  const signature = createHmac('sha256', process.env.OBVIOUS_STATS_KEY!)
    .update('session/' + until)
    .digest('base64url');
  return until + '.' + signature;
}
export function hasSession(req: NextRequest) {
  const value = req.cookies.get(cookie)?.value || '';
  const until = Number(value.split('.')[0]);
  return (
    active &&
    !!process.env.OBVIOUS_STATS_KEY &&
    process.env.OBVIOUS_STATS_KEY.length >= 32 &&
    Number.isSafeInteger(until) &&
    until > Date.now() &&
    same(value, sign(until))
  );
}
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  return local
    ? origin === 'http://' + req.headers.get('host')
    : origin === 'https://obvious-experiences.com' && req.headers.get('host') === 'obvious-experiences.com';
}
export async function readBody(req: Request, max = 900) {
  if (req.headers.get('content-type')?.split(';')[0] !== 'application/json') return null;
  const reader = req.body?.getReader();
  if (!reader || Number(req.headers.get('content-length')) > max) return null;
  try {
    const decoder = new TextDecoder();
    let raw = '',
      size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > max) {
        await reader.cancel();
        return null;
      }
      raw += decoder.decode(value, { stream: true });
    }
    return JSON.parse(raw + decoder.decode()) as unknown;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
