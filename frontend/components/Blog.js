'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiCheck, FiClock, FiCopy, FiShare2 } from 'react-icons/fi';
import { postTags, readingTime } from '@/lib/blog';

export function PostMeta({ post }) {
  return (
    <p className="mono post-meta">
      {post.category && <span className="post-category">{post.category}</span>}
      <span><FiClock aria-hidden="true" /> {readingTime(post)} min read</span>
    </p>
  );
}

export function PostCard({ post, index }) {
  const tags = postTags(post);
  return (
    <Link href={`/blog/${post.slug}`} className="post-card">
      {post.cover && (
        <span className="post-cover">
          <img src={post.cover} alt="" loading="lazy" decoding="async" />
        </span>
      )}
      <span className="post-body">
        <span className="post-top mono">
          <span>{post.category || 'Notes'}</span>
          {index != null && <span>{String(index + 1).padStart(2, '0')}</span>}
        </span>
        <b className="post-title">{post.title}</b>
        {post.excerpt && <span className="post-excerpt">{post.excerpt}</span>}
        <span className="post-foot mono">
          <span><FiClock aria-hidden="true" /> {readingTime(post)} min read</span>
          <span>{tags.join(' · ')}</span>
        </span>
      </span>
    </Link>
  );
}

// Blog index with category filter buttons.
export function BlogList({ posts }) {
  const categories = useMemo(
    () => [...new Set(posts.map(p => p.category).filter(Boolean))],
    [posts]
  );
  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? posts : posts.filter(p => p.category === category);

  if (!posts.length) {
    return <p className="empty-state">No posts published yet — check back soon.</p>;
  }
  return (
    <div>
      {categories.length > 1 && (
        <div className="filter-row" role="group" aria-label="Show posts by category">
          {['All', ...categories].map(c => (
            <button key={c} type="button" aria-pressed={category === c}
              className={`filter-btn${category === c ? ' active' : ''}`}
              onClick={() => setCategory(c)}>
              {c}
              <span className="mono">{c === 'All' ? posts.length : posts.filter(p => p.category === c).length}</span>
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" role="status">Showing {visible.length} of {posts.length} posts</p>
      <ul className="post-grid">
        {visible.map((post, i) => (
          <li key={post.slug}><PostCard post={post} index={i} /></li>
        ))}
      </ul>
    </div>
  );
}

// Home-page blog teaser: latest posts + link to the full blog.
export function BlogTeaser({ posts }) {
  if (!posts.length) return null;
  return (
    <div>
      <ul className="post-grid">
        {posts.slice(0, 3).map((post, i) => (
          <li key={post.slug} data-reveal><PostCard post={post} index={i} /></li>
        ))}
      </ul>
      <p className="view-all-row">
        <Link href="/blog" className="btn ghost read-more">
          Read the blog <FiArrowRight aria-hidden="true" />
        </Link>
      </p>
    </div>
  );
}

// Share / copy-link for an article.
export function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      throw new Error('no native share');
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch { /* clipboard unavailable */ }
    }
  }

  return (
    <span className="share-row">
      <button type="button" className="btn ghost share-btn" onClick={share}>
        {copied ? <FiCheck aria-hidden="true" /> : <FiShare2 aria-hidden="true" />}
        {copied ? 'Link copied' : 'Share this post'}
      </button>
      <span className="sr-only" role="status">{copied ? 'Link copied to clipboard' : ''}</span>
      <FiCopy className="share-hint" aria-hidden="true" />
      <FiArrowUpRight className="share-hint" aria-hidden="true" />
    </span>
  );
}
