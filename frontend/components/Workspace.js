'use client';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { ProjectCards } from './Projects';
import { SkillTabs } from './Skills';
import { Services, Timeline } from './Lists';
import { Contact } from './ContactForm';
import Achievements from './Achievements';
import RotatingBadge from './RotatingBadge';
import { BlogTeaser } from './Blog';
import { SectionBlocks } from './Blocks';
import { publishedPosts } from '@/lib/blog';

const PROCESS = [
  ['Understand', 'The goal, the audience and what the site has to do.'],
  ['Design', 'Layout and interface decisions before code.'],
  ['Build', 'Development with the stack that fits the project.'],
  ['Launch', 'Checks, fixes and going live.']
];
// Real skills from his list, shown as pills in the intro — only names
// that actually exist in the data are rendered.
const PILL_SKILLS = ['React.js', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript',
  'Shopify Development', 'Liquid', 'Squarespace', 'Tailwind CSS', 'Git & GitHub'];

function SectionHead({ index, label, title, note }) {
  return (
    <header className="section-head" data-reveal>
      <p className="mono section-kicker">
        <span>{index}</span>
        <span className="kicker-rule" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2>{title}</h2>
      {note && <p className="lead">{note}</p>}
    </header>
  );
}

// The centre column: ALL content on one smooth scrolling page —
// intro, projects, skills, services, experience, about, contact.
// The right navigation scrollspies these sections. Projects start at
// three with a Read more; skills filter by Frontend / Backend /
// Squarespace / Shopify.
export default function Workspace({ d }) {
  const posts = publishedPosts(d.blog);
  const blocks = d.blocks || [];
  const me = d.profile[0] || {};
  const categories = [...new Set(d.projects.map(p => p.category).filter(Boolean))];
  const pills = PILL_SKILLS.filter(name => d.skills.some(s => s.name === name));
  const currentRole = d.experience[0];

  return (
    <div className="home-sections">
      {/* 01 — Overview / intro. His name and photo live in the left
          rail, so the centre opens with the work itself. */}
      <section id="overview" className="home-section intro-section" aria-label="Overview">
        <div className="intro-grid">
        <div className="intro-copy">
        <p className="mono section-kicker" data-reveal>
          <span>01</span>
          <span className="kicker-rule" aria-hidden="true" />
          <span>{me.role || 'Web Development'}</span>
        </p>
        <h1 className="intro-headline" data-reveal>
          {me.headline || 'I build storefronts and full-stack products.'}
        </h1>
        {me.intro && <p className="lead intro-lead" data-reveal>{me.intro}</p>}
        <p className="intro-meta mono" data-reveal>
          {currentRole && <span>Currently {[currentRole.title, currentRole.company].filter(Boolean).join(', ')}</span>}
          {me.location && <span>{me.location}</span>}
          <span>{d.projects.length} projects · {categories.join(' · ')}</span>
        </p>
        {pills.length > 0 && (
          <ul className="tool-pills" aria-label="Core tools" data-reveal>
            {pills.map(name => <li key={name}>{name}</li>)}
          </ul>
        )}
        <p className="actions" data-reveal>
          <a className="btn" href="#projects">See projects <FiArrowUpRight aria-hidden="true" /></a>
          <a className="btn ghost" href="#contact">Let’s talk</a>
          {me.resume && <a className="btn ghost" href={me.resume}>Download resume</a>}
        </p>
        <SectionBlocks blocks={blocks} section="overview" />
        </div>
        <RotatingBadge />
        </div>
      </section>

      {/* 02 — Projects: three first, filter buttons, Read more */}
      <section id="projects" className="home-section" aria-label="Projects">
        <SectionHead index="02" label="Work" title="Projects"
          note={`${d.projects.length} projects across ${categories.join(', ')}. Three to start — one from each area. Filter by category, read more for the rest, open a project for its case.`} />
        <div data-reveal>
          <ProjectCards items={d.projects} />
        </div>
        <SectionBlocks blocks={blocks} section="projects" />
      </section>

      {/* 03 — Skills: Frontend / Backend / Squarespace / Shopify */}
      <section id="skills" className="home-section" aria-label="Skills">
        <SectionHead index="03" label="Toolkit" title="Skills"
          note={`${d.skills.length} skills and tools. Choose Frontend, Backend, Squarespace or Shopify to see what is in each.`} />
        <div data-reveal>
          <SkillTabs items={d.skills} projects={d.projects} />
        </div>
        <SectionBlocks blocks={blocks} section="skills" />
      </section>

      {/* 04 — Services */}
      <section id="services" className="home-section" aria-label="Services">
        <SectionHead index="04" label="Services" title="What I do" note={me.intro} />
        <Services items={d.services} />
        <div className="stage-section">
          <div className="stage-section-head" data-reveal>
            <h3>How a project runs</h3>
          </div>
          <ol className="process">
            {PROCESS.map(([title, text], i) => (
              <li key={title} data-reveal>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <SectionBlocks blocks={blocks} section="services" />
      </section>

      {/* 05 — Experience */}
      <section id="experience" className="home-section" aria-label="Experience">
        <div className="resume-panel">
          <SectionHead index="05" label="Background" title="Experience" />
          <Timeline items={d.experience} />
        </div>
        <div className="stage-section resume-panel">
          <div className="stage-section-head" data-reveal><h3>Education</h3></div>
          <Timeline items={d.education} />
        </div>
        {d.extracurricular?.length > 0 && (
          <div className="stage-section resume-panel">
            <div className="stage-section-head" data-reveal><h3>Activities</h3></div>
            <Timeline items={d.extracurricular} />
          </div>
        )}
        <Achievements items={d.achievements} />
        <SectionBlocks blocks={blocks} section="experience" />
      </section>

      {/* 06 — About */}
      <section id="about" className="home-section" aria-label="About">
        <SectionHead index="06" label="About" title={me.name || 'About'}
          note={me.about || me.intro} />
        <dl className="about-facts" data-reveal>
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
        <p className="actions" data-reveal>
          <Link href="/about" className="text-link">
            Full about page <FiArrowRight aria-hidden="true" />
          </Link>
        </p>
        <SectionBlocks blocks={blocks} section="about" />
      </section>

      {/* 07 — Blog teaser */}
      <section id="blog" className="home-section" aria-label="Blog">
        <SectionHead index="07" label="Blog" title="Notes & opinions"
          note="What I think about AI, development and e-commerce — from the work itself, not the headlines." />
        <BlogTeaser posts={posts} />
        <SectionBlocks blocks={blocks} section="blog" />
      </section>

      {/* 08 — Contact */}
      <section id="contact" className="home-section" aria-label="Contact">
        <div className="contact-cta" data-reveal>
          <p className="mono page-label">08 · Let’s build something</p>
          <h2>Have a store, site or product in mind?</h2>
          <p>Send the details and I’ll reply with next steps.</p>
        </div>
        <div data-reveal>
          <Contact me={me} />
        </div>
        <SectionBlocks blocks={blocks} section="contact" />
      </section>
    </div>
  );
}
