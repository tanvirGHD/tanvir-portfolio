import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import { PostCard, PostMeta, ShareButton } from '@/components/Blog';
import { BlockList } from '@/components/Blocks';
import { getContent } from '@/lib/content';
import { postTags, publishedPosts } from '@/lib/blog';
import { withSlugs } from '@/lib/slug';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

export const dynamic = 'force-dynamic';

async function findPost(slug) {
  const d = await getContent();
  const posts = publishedPosts(d.blog);
  const index = posts.findIndex(p => p.slug === slug);
  return { d, posts, index, post: posts[index] };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { post } = await findPost(slug);
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title,
    description: post.excerpt || `${post.title} — notes by Tanvir Ahammad.`,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt || '',
      ...(post.cover ? { images: [{ url: post.cover }] } : {})
    }
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { d, posts, index, post } = await findPost(slug);
  if (!post) notFound();

  const me = d.profile[0] || {};
  const prev = posts[index - 1];
  const next = posts[index + 1];
  const related = posts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const more = related.length ? related : posts.filter(p => p.slug !== post.slug).slice(0, 3);
  const tags = postTags(post);

  return (
    <Shell me={me} projects={withSlugs(d.projects)} posts={posts} summary={summarize(d)}>
      <article className="article">
        <p className="case-breadcrumb mono">
          <Link href="/blog"><FiArrowLeft aria-hidden="true" /> All posts</Link>
          <span aria-hidden="true">/</span>
          <span>{post.category || 'Notes'}</span>
        </p>

        <header className="article-head">
          <PostMeta post={post} />
          <h1>{post.title}</h1>
          {post.excerpt && <p className="lead">{post.excerpt}</p>}
          <p className="article-byline">
            By {me.name || 'Tanvir Ahammad'}{me.location ? ` · ${me.location}` : ''}
          </p>
        </header>

        {post.cover && (
          <figure className="article-cover">
            <img src={post.cover} alt="" loading="lazy" decoding="async" />
          </figure>
        )}

        <BlockList blocks={post.blocks} className="article-body" />

        {tags.length > 0 && (
          <ul className="tag-list article-tags" aria-label="Tags">
            {tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        )}

        <ShareButton title={post.title} />

        {more.length > 0 && (
          <section className="stage-section" aria-labelledby="more-posts-heading">
            <div className="stage-section-head">
              <h2 id="more-posts-heading">Keep reading</h2>
              <Link href="/blog" className="text-link">All posts <FiArrowRight aria-hidden="true" /></Link>
            </div>
            <ul className="post-grid">
              {more.map(item => (
                <li key={item.slug}><PostCard post={item} /></li>
              ))}
            </ul>
          </section>
        )}

        <nav className="case-pager" aria-label="More posts">
          {prev
            ? <Link href={`/blog/${prev.slug}`} className="pager-link">
                <span className="mono"><FiArrowLeft aria-hidden="true" /> Previous post</span>
                <b>{prev.title}</b>
              </Link>
            : <span />}
          {next
            ? <Link href={`/blog/${next.slug}`} className="pager-link pager-next">
                <span className="mono">Next post <FiArrowRight aria-hidden="true" /></span>
                <b>{next.title}</b>
              </Link>
            : <span />}
        </nav>
      </article>
    </Shell>
  );
}
