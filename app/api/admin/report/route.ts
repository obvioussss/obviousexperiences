import type { NextRequest } from 'next/server';
import { check, hasSession, json } from '@/lib/audience/access';
import { report } from '@/lib/audience/store';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
  const header = req.headers.get('authorization');
  if (!hasSession(req) && !(header?.startsWith('Bearer ') && check(header.slice(7))))
    return json({ ok: false }, 401);
  try {
    return json(await report());
  } catch {
    return json({ ok: false }, 503);
  }
}
