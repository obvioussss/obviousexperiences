import { check, json } from '@/lib/audience/access';
import { report } from '@/lib/audience/store';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';
export async function GET(req: Request) {
  const header = req.headers.get('authorization');
  if (
    !header?.startsWith('Bearer ') ||
    !process.env.CRON_SECRET ||
    !check(header.slice(7), process.env.CRON_SECRET)
  )
    return json({ ok: false }, 401);
  try {
    const { delayed, pending } = await report(true);
    return json({ ok: !delayed, pending }, delayed ? 503 : 200);
  } catch {
    return json({ ok: false }, 503);
  }
}
