import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import { SkillTabs } from '@/components/Skills';
import { getContent } from '@/lib/content';
import { SectionBlocks } from '@/components/Blocks';
import { withSlugs } from '@/lib/slug';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Skills',
  description: 'Frontend, backend, Squarespace and Shopify skills and tools used by Tanvir Ahammad.'
};

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  return (
    <Shell me={me} projects={withSlugs(d.projects)} summary={summarize(d)}>
      <header className="panel-head">
        <p className="mono page-label">Toolkit</p>
        <h1>Skills</h1>
        <p className="lead">
          {d.skills.length} skills and tools across Frontend, Backend, Squarespace and Shopify.
          Select a category to see what is in it, and where it has been used.
        </p>
      </header>
      <SkillTabs items={d.skills} projects={d.projects} />
      <SectionBlocks blocks={d.blocks} section="skills" />
    </Shell>
  );
}
