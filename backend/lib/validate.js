// Only plain strings are stored. Links must be http(s), a /path, a
// #section anchor or mailto:. Long-form fields (blog block bodies,
// section blocks, descriptions, messages) get a larger budget than
// short labels. Enum-like fields are whitelisted so the CMS can never
// store a value the public site does not know how to render.
const LINK_FIELDS = ['github', 'linkedin', 'facebook', 'photo', 'resume',
  'image', 'link', 'frontend', 'backend', 'live', 'cover', 'href'];
const LONG_FIELDS = { blocks: 60000, body: 60000, description: 20000, message: 20000, about: 20000, intro: 5000, excerpt: 2000, items: 5000, text: 20000 };
const ENUMS = {
  status: ['draft', 'published'],
  kind: ['heading', 'paragraph', 'button', 'image', 'list'],
  section: ['overview', 'projects', 'skills', 'services', 'experience', 'about', 'blog', 'contact']
};

const safeLink = v => !v || /^(https?:\/\/|\/(?!\/)|#[a-z0-9-]+$|mailto:[^@\s]+@[^@\s]+$)/i.test(v);

export function clean(body) {
  const out = {};
  for (const [k, v] of Object.entries(body || {})) {
    if (!/^[a-z]{1,20}$/i.test(k) || typeof v !== 'string') continue;
    let value = v.slice(0, LONG_FIELDS[k] || 3000);
    if (LINK_FIELDS.includes(k) && !safeLink(value)) value = '';
    if (ENUMS[k] && value && !ENUMS[k].includes(value)) continue;
    if (k === 'slug') {
      value = value.toLowerCase().normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 120);
    }
    if (k === 'blocks' && value) {
      // Block bodies are stored as a JSON string of sanitised blocks.
      try {
        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed)) continue;
        value = JSON.stringify(parsed.slice(0, 100).map(block => {
          const b = {};
          for (const [bk, bv] of Object.entries(block || {})) {
            if (!/^[a-z]{1,20}$/i.test(bk) || typeof bv !== 'string') continue;
            b[bk] = LINK_FIELDS.includes(bk) && !safeLink(bv) ? '' : bv.slice(0, 20000);
          }
          if (!ENUMS.kind.includes(b.kind)) b.kind = 'paragraph';
          return b;
        }));
      } catch { continue; }
    }
    out[k] = value;
  }
  return out;
}
