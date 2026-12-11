import { admin } from '@/lib/admin';
import { clean } from '@/lib/validate';
import { json, body } from '@/lib/http';
export const dynamic = 'force-dynamic';

export const GET = admin(async (req, { c, type }) => json((await c.find({ type }).toArray()).map(x => ({ ...x.data, id: String(x._id) })).sort((a, b) => (+a.order || 0) - (+b.order || 0))));
export const POST = admin(async (req, { c, type }) => { await c.insertOne({ type, data: clean(await body(req)) }); return json({ ok: true }); });
