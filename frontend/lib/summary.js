// Left-rail summary, computed from the real content on every page.
export function summarize(d) {
  const current = d.experience?.[0];
  return {
    projectCount: d.projects?.length,
    skillCount: d.skills?.length,
    categoryCount: new Set((d.projects || []).map(p => p.category).filter(Boolean)).size,
    currentRole: current
      ? [current.title, current.company].filter(Boolean).join(', ')
      : ''
  };
}
