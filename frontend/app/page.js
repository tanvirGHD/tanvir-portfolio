import Shell from '@/components/Shell';
import { Filter } from '@/components/Filter';
import { Timeline, Services } from '@/components/Lists';
import { Contact } from '@/components/ContactForm';
import { getContent } from '@/lib/content';
import LocalImage from '@/components/LocalImage';
import courseCertificate from '@/assets/ph-main-course-BaGJNvzk.png';
import { FiArrowDown, FiHome } from 'react-icons/fi';
export const dynamic = 'force-dynamic';

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  const count = c => d.projects.filter(p => p.category === c).length;
  const educationRank = item => {
    const level = (item.level || '').toLowerCase();
    const text = `${item.title || ''} ${item.company || ''}`.toLowerCase();
    if (level === 'course' || /course|certificate|bootcamp|training|programming hero/.test(text)) return 0;
    if (level === 'college' || /college|higher secondary|hsc|school/.test(text)) return 1;
    if (level === 'university' || /university|b\.sc|bachelor|master|degree/.test(text)) return 2;
    return 1;
  };
  const education = [...d.education].sort((a, b) => educationRank(a) - educationRank(b) || (+a.order || 0) - (+b.order || 0));
  return <Shell me={me}>
    <section id="home"><div className="intro reveal">
      <a className="introduce-pill" href="#home" aria-label="Go to introduction"><FiHome /><span>Introduce</span></a>
      <p className="section-kicker">Available for freelance work</p>
      <h1>Hello, I’m <em>{me.name}</em>. {me.headline}</h1>
      <p>{me.intro}</p>
      <p className="actions"><a className="btn" href="#projects">See my work</a>{me.resume && <a className="btn ghost" href={me.resume}>Download resume</a>}</p>
      <div className="stats">{[[count('Shopify'), 'Shopify stores'], [count('Squarespace'), 'Squarespace sites'], [count('Full-Stack'), 'Full-stack apps']].map(([n, t]) => <div key={t}><b>{n}+</b><span>{t}</span></div>)}</div>
      <a className="project-scroll" href="#projects" aria-label="Scroll to my projects">
        <svg className="project-scroll-text" viewBox="0 0 160 160" aria-hidden="true">
          <defs><path id="projectTextPath" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" /></defs>
          <text><textPath href="#projectTextPath" startOffset="5%">MY PROJECTS • MY PROJECTS •</textPath></text>
        </svg>
        <FiArrowDown className="project-scroll-arrow" />
      </a>
    </div></section>
    <section id="about"><div className="reveal"><p className="section-kicker">About</p><h2>Designed with purpose,<br />built for real people.</h2><p className="big about-copy">{me.about || me.intro}</p></div></section>
    <section id="resume">
      <div className="reveal"><p className="section-kicker">Journey</p><h2>Experience & education</h2></div>
      <div className="resume-group reveal"><h3>Experience</h3><Timeline items={d.experience} /></div>
      <div className="resume-group reveal"><h3>Education</h3><Timeline items={education} /></div>
      {d.extracurricular?.length > 0 && <div className="resume-group reveal"><h3>Extra-curricular activities</h3><Timeline items={d.extracurricular} /></div>}
      {d.achievements.map(a => <article key={a.id} className="achievement-card reveal"><div className="achievement-certificate"><LocalImage type="achievements" id={a.id} title={a.title} src={a.image || (a.title?.toLowerCase().includes('complete web development course') ? courseCertificate.src : '')} alt={a.title} /></div><div className="achievement-copy"><span className="achievement-eyebrow">Achievement</span><h3>{a.title}</h3><p>{a.description}</p></div></article>)}
    </section>
    <section id="services"><div className="reveal"><p className="section-kicker">Expertise</p><h2>What I do</h2><Services items={d.services} /></div></section>
    <section id="skills"><div className="reveal"><p className="section-kicker">Toolkit</p><h2>Skills & tools</h2><Filter items={d.skills} field="group" kind="skills" /></div></section>
    <section id="projects"><div className="reveal"><p className="section-kicker">Selected work</p><h2>Featured projects</h2><Filter items={d.projects} field="category" /></div></section>
    <section id="contact"><div className="reveal"><p className="section-kicker">Contact</p><h2>Let’s work together</h2><Contact me={me} /></div></section>
  </Shell>;
}
