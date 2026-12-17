import type { NextRequest } from 'next/server';
import { active, json, readBody, sameOrigin } from '@/lib/audience/access';
import { compileEvent } from '@/lib/audience/model';
import { collect } from '@/lib/audience/store';
export async function POST(req: NextRequest) {
  if (!active || !sameOrigin(req) || req.cookies.get('obv_stats')?.value !== 'yes')
    return json({ ok: false }, 403);
  if (/bot\b|spider|crawler|preview|lighthouse|uptimerobot/i.test(req.headers.get('user-agent') || ''))
    return new Response(null, { status: 204 });
  const event = compileEvent(await readBody(req), req.headers.get('x-vercel-ip-country'));
  if (!event) return json({ ok: false }, 400);
  try {
    await collect(event);
    return new Response(null, { status: 204 });
  } catch {
    return json({ ok: false }, 503);
  }
}
