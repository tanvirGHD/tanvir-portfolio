import { col } from '@/lib/db';
import { clean } from '@/lib/validate';
import { limited } from '@/lib/rateLimit';
import { json, body, ip, safe } from '@/lib/http';
export const dynamic = 'force-dynamic';

export const POST = safe(async req => {
  if (limited('c' + ip(req), 5)) return json({ error: 'Too many messages. Try again later.' }, 429);
  const d = clean(await body(req));
  if (!d.name || !d.email || !d.message) return json({ error: 'Fill in all fields.' }, 400);
  await (await col()).insertOne({ type: 'messages', data: { name: d.name, email: d.email, message: d.message } });
  return json({ ok: true });
});
