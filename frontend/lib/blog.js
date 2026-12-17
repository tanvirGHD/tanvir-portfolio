import { slugify, tagList } from './slug';

// Blog helpers shared by the list, article, teaser and admin preview.
// A post's body is a list of blocks; the CMS stores it as a JSON
// string, the seed/fallback keep it as an array — accept both.
export function parseBlocks(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch { /* fall through to plain paragraph */ }
    return [{ kind: 'paragraph', text: value }];
  }
  return [];
}

export function postSlug(post) {
  return post?.slug || slugify(post?.title || 'post');
}

export function publishedPosts(posts = []) {
  const seen = new Map();
  return posts
    .filter(post => post && post.status !== 'draft' && post.title)
    .map(post => {
      const base = postSlug(post);
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      return { ...post, slug: count === 1 ? base : `${base}-${count}` };
    });
}

export function readingTime(post) {
  const words = parseBlocks(post?.blocks)
    .map(block => `${block.text || ''} ${block.items || ''} ${block.label || ''}`)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const postTags = post => tagList(post?.tags);
