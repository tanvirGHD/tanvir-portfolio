import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import Achievements from '@/components/Achievements';
import { SectionBlocks } from '@/components/Blocks';
import { Timeline } from '@/components/Lists';
import { getContent } from '@/lib/content';
import { withSlugs } from '@/lib/slug';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'About',
  description: 'About Md. Tanvir Ahammad — experience, education and achievements.'
};

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  const categories = [...new Set(d.projects.map(p => p.category).filter(Boolean))];
  const currentRole = d.experience[0];
  return (
    <Shell me={me} projects={withSlugs(d.projects)} summary={summarize(d)}>
      <header className="panel-head">
        <p className="mono page-label">About</p>
        <h1>{me.name}</h1>
        <p className="lead">{me.about || me.intro}</p>
      </header>

      <dl className="about-facts">
        {me.role && <div><dt className="mono">Role</dt><dd>{me.role}</dd></div>}
        {currentRole && (
          <div><dt className="mono">Currently</dt>
            <dd>{[currentRole.title, currentRole.company].filter(Boolean).join(', ')}</dd></div>
        )}
        {me.location && <div><dt className="mono">Based in</dt><dd>{me.location}</dd></div>}
        <div><dt className="mono">Work</dt>
          <dd>{d.projects.length} projects · {categories.join(' · ')}</dd></div>
        {me.email && (
          <div><dt className="mono">Email</dt>
            <dd><a href={`mailto:${me.email}`}>{me.email}</a></dd></div>
        )}
      </dl>

      <section className="stage-section resume-panel" aria-labelledby="experience-heading">
        <div className="stage-section-head"><h2 id="experience-heading">Experience</h2></div>
        <Timeline items={d.experience} />
      </section>

      <section className="stage-section resume-panel" aria-labelledby="education-heading">
        <div className="stage-section-head"><h2 id="education-heading">Education</h2></div>
        <Timeline items={d.education} />
      </section>

      {d.extracurricular?.length > 0 && (
        <section className="stage-section resume-panel" aria-labelledby="activities-heading">
          <div className="stage-section-head"><h2 id="activities-heading">Activities</h2></div>
          <Timeline items={d.extracurricular} />
        </section>
      )}

      {d.achievements.length > 0 && (
        <section className="stage-section" aria-labelledby="achievements-heading">
          <div className="stage-section-head"><h2 id="achievements-heading">Achievements</h2></div>
          <Achievements items={d.achievements} />
        </section>
      )}
      <SectionBlocks blocks={d.blocks} section="about" />
    </Shell>
  );
}
