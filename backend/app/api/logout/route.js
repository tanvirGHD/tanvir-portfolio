import { cookie } from '@/lib/auth';
export const dynamic = 'force-dynamic';

export const POST = () => Response.json({ ok: true }, { headers: { 'Set-Cookie': cookie('', 0) } });
