import { createHash } from 'node:crypto';
import { database } from '@/lib/db';
import { limited } from '@/lib/rateLimit';
import { json, body, safe } from '@/lib/http';
export const dynamic = 'force-dynamic';

// Privacy-first pageview recording: the browser sends a random
// anonymous visitor id (kept in its own localStorage); only a SHA-256
// hash of it is stored, together with the path and timestamp. No IP
// address, no user agent, no referrer is recorded. Admin pages are
// never tracked (the frontend tracker also skips them and honours
// Do Not Track).
export const POST = safe(async req => {
  const b = await body(req);
  const path = typeof b.path === 'string' ? b.path.slice(0, 200) : '';
  const visitor = typeof b.visitor === 'string' ? b.visitor.slice(0, 128) : '';
  if (!/^\/[a-z0-9\-_/]*$/i.test(path) || path.startsWith('/admin') || visitor.length < 8) {
    return json({ ok: true }); // silently ignore junk / admin
  }
  const visitorHash = createHash('sha256').update(visitor).digest('hex');
  if (limited('pv' + visitorHash, 300)) return json({ ok: true });
  const db = await database();
  await db.collection('pageviews').insertOne({ path, visitorHash, at: new Date() });
  return json({ ok: true });
});
