export const json = (d, status = 200) => Response.json(d, { status });
export const body = req => req.json().catch(() => ({}));
export const ip = req => req.headers.get('x-forwarded-for') || 'local';
// wraps every route so errors never leak details
export const safe = fn => async (req, ctx) => {
  try { return await fn(req, ctx); }
  catch (e) { console.error(e); return json({ error: 'Server error. Check backend/.env and MongoDB access.' }, 500); }
};
