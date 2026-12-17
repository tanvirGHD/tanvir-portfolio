'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { SiCss, SiExpress, SiFigma, SiFirebase, SiGit, SiHtml5, SiJavascript, SiJsonwebtokens, SiMongodb, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostman, SiReact, SiShopify, SiSquarespace, SiTailwindcss, SiTypescript, SiVercel } from 'react-icons/si';
import { FiCode, FiCreditCard, FiGrid, FiKey, FiLayout, FiRepeat, FiShoppingBag } from 'react-icons/fi';

const ICONS = [
  ['next', SiNextdotjs], ['react', SiReact], ['node', SiNodedotjs], ['mongo', SiMongodb],
  ['typescript', SiTypescript], ['javascript', SiJavascript], ['html', SiHtml5], ['css', SiCss],
  ['liquid', SiShopify], ['shopify api', FiRepeat], ['payment', FiCreditCard],
  ['sections', FiLayout], ['custom theme', FiShoppingBag], ['shopify', SiShopify],
  ['squarespace', SiSquarespace], ['express', SiExpress], ['nest', SiNestjs], ['git', SiGit],
  ['firebase', SiFirebase], ['tailwind', SiTailwindcss], ['figma', SiFigma], ['pixso', FiGrid],
  ['postman', SiPostman], ['jwt', SiJsonwebtokens], ['oauth', FiKey], ['rest', FiRepeat],
  ['vercel', SiVercel], ['netlify', SiVercel]
];
const iconFor = name => ICONS.find(([k]) => name?.toLowerCase().includes(k))?.[1] || FiCode;

// His four skill buckets. Every existing skill is mapped by technology:
//   Frontend   HTML/CSS/JS/TS, React, Next.js, Tailwind, Figma & Pixso
//   Backend    Node, Express, NestJS, MongoDB, REST, JWT/OAuth,
//              Firebase, Postman, Git & GitHub, Vercel & Netlify
//   Squarespace Squarespace
//   Shopify    Shopify Development, 2.0, Liquid, themes, sections,
//              Shopify APIs, payment integration
export const SKILL_BUCKETS = ['Frontend', 'Backend', 'Squarespace', 'Shopify'];

const BUCKET_NOTES = {
  Frontend: 'Interfaces people actually use — fast, responsive and accessible.',
  Backend: 'APIs, data and auth behind the product, plus the tools that ship it.',
  Squarespace: 'Squarespace websites for businesses that need a clean, managed site.',
  Shopify: 'Storefronts, custom Liquid sections and the commerce plumbing behind them.'
};

export function bucketFor(skill) {
  const name = String(skill?.name || '').toLowerCase();
  const group = String(skill?.group || '').toLowerCase();
  if (/shopify|liquid|payment|custom theme|sections/.test(name)) return 'Shopify';
  if (name.includes('squarespace')) return 'Squarespace';
  if (/node|express|nest|mongo|rest|jwt|oauth|firebase|postman|git|vercel|netlify|api|database|server/.test(name)) return 'Backend';
  if (/html|css|javascript|typescript|react|next|tailwind|figma|pixso|ui|ux|frontend|front-end/.test(name)) return 'Frontend';
  if (group.includes('shopify')) return 'Shopify';
  if (group.includes('squarespace')) return 'Squarespace';
  return 'Frontend';
}

// How many of his listed projects actually use this skill — counted from
// the project tags/categories, never estimated.
function usageCount(skillName, projects) {
  const base = String(skillName || '').toLowerCase().replace(/\.js$/, '').split(/[\s&/]+/)[0];
  if (!base || base.length < 3) return 0;
  return projects.filter(p =>
    `${p.category || ''} ${p.tags || ''}`.toLowerCase().includes(base)).length;
}

// Skills behind filter buttons: Frontend / Backend / Squarespace /
// Shopify. Only the selected bucket shows, with a GSAP stagger on switch.
export function SkillTabs({ items, projects = [] }) {
  const buckets = useMemo(() => {
    const map = Object.fromEntries(SKILL_BUCKETS.map(bucket => [bucket, []]));
    items.forEach(skill => map[bucketFor(skill)].push(skill));
    return map;
  }, [items]);
  const [selected, setSelected] = useState('Frontend');
  const tabRefs = useRef([]);
  const panelRef = useRef(null);
  const firstRender = useRef(true);
  const active = SKILL_BUCKETS.includes(selected) ? selected : 'Frontend';
  const groupItems = buckets[active] || [];
  const bucketProjects = projects.filter(p =>
    p.category?.toLowerCase() === active.toLowerCase()).length;

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = panelRef.current?.querySelectorAll('.skill-list li, .skill-note');
    if (!cards?.length) return;
    const tween = gsap.fromTo(cards,
      { y: 18, opacity: 0 },
      {
        y: 0, opacity: 1, duration: .45, stagger: .04,
        ease: 'power3.out', clearProps: 'transform,opacity'
      });
    return () => tween.kill();
  }, [active]);

  function onTabKeys(event, index) {
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % SKILL_BUCKETS.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + SKILL_BUCKETS.length) % SKILL_BUCKETS.length;
    if (next === null) return;
    event.preventDefault();
    setSelected(SKILL_BUCKETS[next]);
    tabRefs.current[next]?.focus();
  }

  if (!items.length) return <p className="empty-state">Skills will be listed here soon.</p>;

  return (
    <div className="skill-tabs">
      <div className="filter-row" role="tablist" aria-label="Skill categories">
        {SKILL_BUCKETS.map((bucket, i) => (
          <button key={bucket} type="button" role="tab"
            id={`skill-tab-${i}`} aria-selected={bucket === active}
            aria-controls="skill-panel" tabIndex={bucket === active ? 0 : -1}
            ref={el => { tabRefs.current[i] = el; }}
            className={`filter-btn${bucket === active ? ' active' : ''}`}
            onClick={() => setSelected(bucket)}
            onKeyDown={event => onTabKeys(event, i)}>
            {bucket}
            <span className="mono">{buckets[bucket].length}</span>
          </button>
        ))}
      </div>

      <div id="skill-panel" role="tabpanel"
        aria-labelledby={`skill-tab-${SKILL_BUCKETS.indexOf(active)}`}
        className="skill-panel" ref={panelRef}>
        <p className="skill-note">
          <span>{BUCKET_NOTES[active]}</span>
          {bucketProjects > 0 && (
            <small className="mono">{bucketProjects} {active} project{bucketProjects === 1 ? '' : 's'} listed</small>
          )}
        </p>
        {groupItems.length === 0
          ? <p className="empty-state">No {active} skills listed yet.</p>
          : (
            <ul className="skill-list">
              {groupItems.map(skill => {
                const Icon = iconFor(skill.name);
                const used = usageCount(skill.name, projects);
                return (
                  <li key={skill.id || skill.name}>
                    <Icon aria-hidden="true" />
                    <span className="skill-name">{skill.name}</span>
                    {used > 0 && <small className="mono">in {used} project{used === 1 ? '' : 's'}</small>}
                  </li>
                );
              })}
            </ul>
          )}
      </div>
    </div>
  );
}
