import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import { ProjectCards } from '@/components/Projects';
import { getContent } from '@/lib/content';
import { SectionBlocks } from '@/components/Blocks';
import { withSlugs } from '@/lib/slug';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Projects',
  description: 'Selected Shopify, Squarespace and full-stack projects by Tanvir Ahammad.'
};

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  const categories = [...new Set(d.projects.map(p => p.category).filter(Boolean))];
  return (
    <Shell me={me} projects={withSlugs(d.projects)} summary={summarize(d)}>
      <header className="panel-head">
        <p className="mono page-label">Work</p>
        <h1>Projects</h1>
        <p className="lead">
          {d.projects.length} projects across {categories.join(', ')}.
          Filter by Full-Stack, Shopify or Squarespace, then open a project to read its case.
        </p>
      </header>
      <ProjectCards items={d.projects} startExpanded />
      <SectionBlocks blocks={d.blocks} section="projects" />
    </Shell>
  );
}
