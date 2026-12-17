// Stable, human-readable slugs for project detail routes (/projects/[slug]).
export function slugify(value) {
  return String(value || 'project')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'project';
}

// Assign a unique slug to every project, preserving list order so the
// index, command palette and detail route all agree on the same URLs.
export function withSlugs(projects = []) {
  const seen = new Map();
  return projects.map(project => {
    const base = slugify(project.title);
    const count = (seen.get(base) || 0) + 1;
    seen.set(base, count);
    return { ...project, slug: count === 1 ? base : `${base}-${count}` };
  });
}

export const tagList = value =>
  String(value || '').split(',').map(tag => tag.trim()).filter(Boolean);
