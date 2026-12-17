import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import { BlogList } from '@/components/Blog';
import { SectionBlocks } from '@/components/Blocks';
import { getContent } from '@/lib/content';
import { publishedPosts } from '@/lib/blog';
import { withSlugs } from '@/lib/slug';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Blog',
  description: 'Notes and opinions from Tanvir Ahammad on AI, web development and e-commerce — what is hype, what is useful, and what he is learning.'
};

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  const posts = publishedPosts(d.blog);
  return (
    <Shell me={me} projects={withSlugs(d.projects)} posts={posts} summary={summarize(d)}>
      <header className="panel-head">
        <p className="mono page-label">Blog</p>
        <h1>Notes on building for the web</h1>
        <p className="lead">
          My opinions on AI, development and e-commerce — written from the
          work itself, not from headlines. Filter by category, open a post to read.
        </p>
      </header>
      <BlogList posts={posts} />
      <SectionBlocks blocks={d.blocks} section="blog" />
    </Shell>
  );
}
