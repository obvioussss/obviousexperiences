import { NextResponse, type NextRequest } from 'next/server';
import {
  check,
  cookie,
  duration,
  local,
  privateHeaders,
  sign,
  json,
  sameOrigin,
  readBody,
  hasSession,
} from '@/lib/audience/access';
export const dynamic = 'force-dynamic';
export function GET(req: NextRequest) {
  return json({ authenticated: hasSession(req) });
}
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ ok: false }, 403);
  const data = (await readBody(req, 256)) as { key?: unknown } | null;
  if (!check(data?.key)) {
    await new Promise((r) => setTimeout(r, 500));
    return json({ ok: false }, 401);
  }
  return session(true);
}
export function DELETE(req: NextRequest) {
  return sameOrigin(req) ? session(false) : json({ ok: false }, 403);
}
function session(open: boolean) {
  const res = NextResponse.json({ ok: true }, { headers: privateHeaders });
  res.cookies.set(cookie, open ? sign(Date.now() + duration * 1000) : '', {
    httpOnly: true,
    secure: !local,
    sameSite: 'strict',
    path: '/api/admin',
    maxAge: open ? duration : 0,
  });
  return res;
}
