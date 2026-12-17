import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import { Services } from '@/components/Lists';
import { getContent } from '@/lib/content';
import { SectionBlocks } from '@/components/Blocks';
import { withSlugs } from '@/lib/slug';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Services',
  description: 'Web development, UI/UX design and landing page services by Tanvir Ahammad.'
};

const PROCESS = [
  ['Understand', 'The goal, the audience and what the site has to do.'],
  ['Design', 'Layout and interface decisions before code.'],
  ['Build', 'Development with the stack that fits the project.'],
  ['Launch', 'Checks, fixes and going live.']
];

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  return (
    <Shell me={me} projects={withSlugs(d.projects)} summary={summarize(d)}>
      <header className="panel-head">
        <p className="mono page-label">Services</p>
        <h1>What I do</h1>
        <p className="lead">{me.intro}</p>
      </header>
      <Services items={d.services} />
      <section className="stage-section" aria-labelledby="process-heading">
        <div className="stage-section-head"><h2 id="process-heading">How a project runs</h2></div>
        <ol className="process">
          {PROCESS.map(([title, text], i) => (
            <li key={title}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <SectionBlocks blocks={d.blocks} section="services" />
    </Shell>
  );
}
