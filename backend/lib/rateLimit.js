const hits = new Map();
export function limited(key, max) {
  const now = Date.now(), h = hits.get(key);
  if (!h || now > h.until) { hits.set(key, { n: 1, until: now + 15 * 60e3 }); return false; }
  return ++h.n > max;
}
