export async function getContent() {
  const r = await fetch(`${process.env.BACKEND_URL || 'http://localhost:5001'}/api/content`, { cache: 'no-store' });
  if (!r.ok) throw new Error('Content unavailable');
  return r.json();
}
