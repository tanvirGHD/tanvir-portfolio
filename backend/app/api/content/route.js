import { col, TYPES } from '@/lib/db';
import { json, safe } from '@/lib/http';
export const dynamic = 'force-dynamic';

export const GET = safe(async () => {
  const all = await (await col()).find({ type: { $in: TYPES } }).toArray();
  all.sort((a, b) => (+a.data.order || 0) - (+b.data.order || 0));
  // Draft blog posts never leave the backend on the public endpoint.
  const visible = all.filter(x => x.type !== 'blog' || x.data.status !== 'draft');
  return json(Object.fromEntries(TYPES.map(t => [t, visible.filter(x => x.type === t).map(x => ({ ...x.data, id: String(x._id) }))])));
});
