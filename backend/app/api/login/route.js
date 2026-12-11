import { same, cookie, createToken } from '@/lib/auth';
import { limited } from '@/lib/rateLimit';
import { json, body, ip, safe } from '@/lib/http';
export const dynamic = 'force-dynamic';

export const POST = safe(async req => {
  if (limited('l' + ip(req), 8) || limited('all-logins', 40)) return json({ error: 'Too many attempts. Wait 15 minutes.' }, 429);
  const { ADMIN_USER: u, ADMIN_PASSWORD: p } = process.env;
  if (!u || !p || p === 'change-this') return json({ error: 'Set ADMIN_PASSWORD in backend/.env first.' }, 500);
  const b = await body(req);
  if (!(same(b.user, u) & same(b.password, p))) return json({ error: 'Wrong username or password.' }, 401);
  return Response.json({ ok: true }, { headers: { 'Set-Cookie': cookie(await createToken(), 28800) } });
});
