import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import Workspace from '@/components/Workspace';
import { getContent } from '@/lib/content';
import { withSlugs } from '@/lib/slug';
import { publishedPosts } from '@/lib/blog';

export const dynamic = 'force-dynamic';

// Home: profile flush left, all content scrolling in the centre,
// scrollspy navigation flush right.
export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  return (
    <Shell me={me} projects={withSlugs(d.projects)} posts={publishedPosts(d.blog)} summary={summarize(d)}>
      <Workspace d={d} />
    </Shell>
  );
}
