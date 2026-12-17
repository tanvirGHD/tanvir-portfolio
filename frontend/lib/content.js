import { fallbackContent } from './fallbackContent';

const TYPES = ['profile', 'skills', 'projects', 'experience', 'education', 'extracurricular', 'services', 'achievements', 'blog', 'blocks', 'messages'];

// Live CMS data wins; if the backend is down, slow, or returns a partial
// payload, fall back per-section to the seeded content so the portfolio
// is never blank. Admin/contact writes still go to the real backend.
export async function getContent() {
  try {
    const r = await fetch(`${process.env.BACKEND_URL || 'http://localhost:5001'}/api/content`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3500)
    });
    if (!r.ok) throw new Error('Content unavailable');
    const data = await r.json();
    return Object.fromEntries(TYPES.map(t => {
      // Blog and section blocks are trusted even when empty: deleting
      // every post/block in admin must not resurrect the seed. Other
      // sections keep the never-blank per-section fallback.
      if (t === 'blog' || t === 'blocks') {
        return [t, Array.isArray(data?.[t]) ? data[t] : fallbackContent[t]];
      }
      return [t, Array.isArray(data?.[t]) && data[t].length ? data[t] : fallbackContent[t]];
    }));
  } catch {
    return fallbackContent;
  }
}
