import { admin } from '@/lib/admin';
import { clean } from '@/lib/validate';
import { json, body } from '@/lib/http';
export const dynamic = 'force-dynamic';

export const PUT = admin(async (req, { c, q }) => { await c.updateOne(q, { $set: { data: clean(await body(req)) } }); return json({ ok: true }); });
export const DELETE = admin(async (req, { c, q }) => { await c.deleteOne(q); return json({ ok: true }); });
