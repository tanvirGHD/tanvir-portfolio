'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiArrowUpRight, FiBriefcase, FiCheck, FiCode, FiCompass, FiCopy, FiFolder,
  FiEdit3, FiLayers, FiMail, FiMapPin, FiMoon, FiSearch, FiSun, FiUser
} from 'react-icons/fi';
import { FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import ProfilePhoto from './ProfilePhoto';

// Edge-to-edge three-pane shell: profile flush LEFT, scrolling content
// CENTRE, navigation flush RIGHT. No outer padding, no floating cards —
// hairline dividers only. On the home page the right navigation is a
// scrollspy over the centre column's sections.
export const SECTIONS = [
  ['overview', 'Overview', FiCompass],
  ['projects', 'Projects', FiFolder],
  ['skills', 'Skills', FiCode],
  ['services', 'Services', FiLayers],
  ['experience', 'Experience', FiBriefcase],
  ['about', 'About', FiUser],
  ['blog', 'Blog', FiEdit3],
  ['contact', 'Contact', FiMail]
];
const SECTION_IDS = SECTIONS.map(([id]) => id);
const ROUTE_SECTION = {
  '/projects': 'projects', '/skills': 'skills', '/services': 'services',
  '/about': 'about', '/blog': 'blog', '/contact': 'contact'
};
const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Shell({ me = {}, projects = [], posts = [], summary = {}, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [dark, setDark] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const [clock, setClock] = useState('');
  const [copied, setCopied] = useState(false);
  const stageRef = useRef(null);
  const paletteInput = useRef(null);
  const lastFocused = useRef(null);
  const isHome = pathname === '/';

  const scrollToSection = useCallback((id, smooth = true) => {
    const stage = stageRef.current;
    const target = document.getElementById(id);
    if (!stage || !target) return false;
    const topbar = stage.querySelector('.stage-topbar');
    const offset = (topbar?.offsetHeight || 0) + 8;
    const behavior = smooth && !reducedMotion() ? 'smooth' : 'auto';
    if (window.innerWidth > 760) {
      stage.scrollTo({ top: target.offsetTop - offset, behavior });
    } else {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset - 8,
        behavior
      });
    }
    setActiveSection(id);
    return true;
  }, []);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== 'light');
    const tick = () => setClock(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()));
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, []);

  // Arriving on /#projects (or any section hash) scrolls the centre
  // column to that section once the shell has mounted.
  useEffect(() => {
    if (!isHome) return;
    const id = window.location.hash.replace('#', '');
    if (SECTION_IDS.includes(id)) {
      const raf = requestAnimationFrame(() => scrollToSection(id, false));
      return () => cancelAnimationFrame(raf);
    }
  }, [isHome, scrollToSection]);

  // Scrollspy: highlight the section currently in the centre column.
  useEffect(() => {
    if (!isHome) return;
    const stage = stageRef.current;
    const sections = SECTION_IDS
      .map(id => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, {
      root: window.innerWidth > 760 ? stage : null,
      rootMargin: '-38% 0px -55% 0px'
    });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  // GSAP: entrance choreography, scroll reveals in the centre column,
  // animated counters. Content is visible by default — GSAP only
  // animates FROM states it sets itself, so no-JS/reduced-motion users
  // see everything immediately.
  useEffect(() => {
    if (reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const stage = stageRef.current;
    const scroller = window.innerWidth > 760 ? stage : window;
    const ctx = gsap.context(() => {
      // Rails fade in with opacity ONLY. Animating their transform
      // (or scaling on hover) made the left sidebar feel like it
      // shook/grew under the cursor — dimensions stay rock-stable.
      gsap.from('.profile-rail .rail-anim, .nav-rail .rail-anim', {
        opacity: 0, duration: .7, stagger: .05, ease: 'power2.out',
        clearProps: 'opacity'
      });
      gsap.utils.toArray('[data-reveal]').forEach(el => {
        gsap.from(el, {
          y: 30, opacity: 0, duration: .85, ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, scroller, start: 'top 92%', once: true }
        });
      });
      gsap.utils.toArray('[data-count]').forEach(el => {
        const end = Number(el.dataset.count) || 0;
        const obj = { value: 0 };
        gsap.to(obj, {
          value: end, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: el, scroller, start: 'top 96%', once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.value)); }
        });
      });
    });
    return () => ctx.revert();
  }, [pathname]);

  useEffect(() => {
    const onKey = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        lastFocused.current = document.activeElement;
        setPaletteOpen(open => !open);
      }
      if (event.key === 'Escape') setPaletteOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (paletteOpen) {
      setQuery(''); setHighlight(0);
      requestAnimationFrame(() => paletteInput.current?.focus());
    } else {
      lastFocused.current?.focus?.();
    }
  }, [paletteOpen]);

  function toggleTheme() {
    const mode = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = mode;
    setDark(!dark);
    try { localStorage.mode = mode; } catch {}
  }

  async function copyEmail() {
    if (!me.email) return;
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  const routeSection = Object.entries(ROUTE_SECTION)
    .find(([route]) => pathname.startsWith(route))?.[1];
  const active = isHome ? activeSection : routeSection;
  const activeLabel = SECTIONS.find(([id]) => id === active)?.[1] || 'Portfolio';

  const commands = useMemo(() => {
    const sections = SECTIONS.map(([id, label]) => ({
      label, href: id === 'overview' ? '/' : `/#${id}`, kind: 'Section'
    }));
    const pages = [
      ['All projects page', '/projects'], ['Skills page', '/skills'],
      ['Services page', '/services'], ['About page', '/about'], ['Blog', '/blog'], ['Contact page', '/contact']
    ].map(([label, href]) => ({ label, href, kind: 'Page' }));
    const work = projects.map(p => ({
      label: p.title, href: `/projects/${p.slug}`, kind: p.category || 'Project'
    }));
    const articles = posts.map(post => ({
      label: post.title, href: `/blog/${post.slug}`, kind: post.category || 'Blog'
    }));
    const actions = [
      ...(me.email ? [{ label: `Copy email — ${me.email}`, kind: 'Action', action: 'copy' }] : []),
      { label: dark ? 'Switch to light theme' : 'Switch to dark theme', kind: 'Action', action: 'theme' }
    ];
    const all = [...sections, ...pages, ...work, ...articles, ...actions];
    const q = query.trim().toLowerCase();
    return q ? all.filter(item => `${item.label} ${item.kind}`.toLowerCase().includes(q)) : all;
  }, [projects, posts, me.email, dark, query]);

  function goTo(href) {
    if (isHome && href.startsWith('/#')) {
      const id = href.slice(2);
      window.history.pushState(null, '', href);
      scrollToSection(id);
    } else if (isHome && href === '/') {
      window.history.pushState(null, '', '/');
      scrollToSection('overview');
    } else {
      router.push(href);
    }
  }

  function runCommand(item) {
    setPaletteOpen(false);
    if (!item) return;
    if (item.action === 'copy') copyEmail();
    else if (item.action === 'theme') toggleTheme();
    else if (item.href) goTo(item.href);
  }

  function paletteKeys(event) {
    if (event.key === 'ArrowDown') { event.preventDefault(); setHighlight(h => Math.min(h + 1, commands.length - 1)); }
    if (event.key === 'ArrowUp') { event.preventDefault(); setHighlight(h => Math.max(h - 1, 0)); }
    if (event.key === 'Enter') { event.preventDefault(); runCommand(commands[highlight]); }
  }

  const social = [
    ['github', 'GitHub', FaGithub], ['linkedin', 'LinkedIn', FaLinkedinIn], ['facebook', 'Facebook', FaFacebookF]
  ].filter(([key]) => me[key]);
  const githubUrl = me.github || 'https://github.com/tanvirGHD';
  const stats = [
    [summary.projectCount ?? projects.length, 'Projects'],
    [summary.skillCount, 'Skills'],
    [summary.categoryCount, 'Areas']
  ].filter(([value]) => value != null);

  const navList = (className, label) => (
    <nav className={className} aria-label={label}>
      {SECTIONS.map(([id, text, Icon], i) => (
        <Link key={id} href={id === 'overview' ? '/' : id === 'blog' && !isHome ? '/blog' : `/#${id}`}
          aria-current={active === id ? 'true' : undefined}
          className={active === id ? 'active' : ''}
          onClick={event => {
            if (isHome) {
              event.preventDefault();
              goTo(id === 'overview' ? '/' : `/#${id}`);
            }
          }}>
          <span className="mono nav-index">{String(i + 1).padStart(2, '0')}</span>
          <Icon aria-hidden="true" />
          <span className="nav-text">{text}</span>
          {id === 'projects' && <small className="mono nav-count">{summary.projectCount ?? projects.length}</small>}
          {id === 'blog' && posts.length > 0 && <small className="mono nav-count">{posts.length}</small>}
        </Link>
      ))}
    </nav>
  );

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>

    <div className="workspace">
      {/* LEFT — profile, flush to the left edge */}
      <aside className="profile-rail" aria-label="Profile">
        <div className="profile-photo rail-anim">
          <ProfilePhoto me={me} />
          <span className="photo-tag mono">{me.role || 'Web Development'}</span>
        </div>
        <div className="profile-body">
          <h2 className="profile-name rail-anim">{me.name || 'Tanvir Ahammad'}</h2>
          {me.headline && <p className="profile-headline rail-anim">{me.headline}</p>}

          <ul className="profile-meta rail-anim">
            {summary.currentRole && (
              <li><FiBriefcase aria-hidden="true" /><span>{summary.currentRole}</span></li>
            )}
            {me.location && (
              <li><FiMapPin aria-hidden="true" /><span>{me.location}</span></li>
            )}
            {clock && (
              <li className="mono profile-clock">
                <span className="clock-dot" aria-hidden="true" />
                Dhaka {clock} local
              </li>
            )}
          </ul>

          {stats.length > 0 && (
            <dl className="profile-stats rail-anim">
              {stats.map(([value, text]) => (
                <div key={text}>
                  <dd data-count={value}>{value}</dd>
                  <dt>{text}</dt>
                </div>
              ))}
            </dl>
          )}

          <div className="profile-actions rail-anim">
            <Link className="btn" href="/#projects"
              onClick={event => { if (isHome) { event.preventDefault(); goTo('/#projects'); } }}>
              View projects <FiArrowUpRight aria-hidden="true" />
            </Link>
            <Link className="btn ghost" href="/#contact"
              onClick={event => { if (isHome) { event.preventDefault(); goTo('/#contact'); } }}>
              Let’s talk
            </Link>
            {me.resume && <a className="btn ghost" href={me.resume}>Resume</a>}
          </div>

          <div className="profile-connect rail-anim">
            {me.email && (
              <span className="email-copy">
                <a href={`mailto:${me.email}`} title={me.email}>{me.email}</a>
                <button type="button" onClick={copyEmail} aria-label="Copy email address">
                  {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                </button>
                <span className="sr-only" role="status">{copied ? 'Email copied' : ''}</span>
              </span>
            )}
            <span className="social">
              <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                <FaGithub aria-hidden="true" />
              </a>
              {social.filter(([key]) => key !== 'github').map(([key, text, Icon]) => (
                <a key={key} href={me[key]} target="_blank" rel="noreferrer" aria-label={text} title={text}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
              <button type="button" onClick={toggleTheme}
                aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={dark ? 'Light mode' : 'Dark mode'}>
                {dark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
              </button>
            </span>
          </div>
        </div>
      </aside>

      {/* CENTRE — scrolling content column */}
      <main id="main-content" className="stage" ref={stageRef}>
        <div className="stage-topbar">
          <span className="mono topbar-section">
            <span className="clock-dot" aria-hidden="true" />
            {activeLabel}
          </span>
          <span className="topbar-meta mono">
            {[summary.currentRole, me.location].filter(Boolean).join(' · ')}
          </span>
          <button type="button" className="topbar-search" aria-haspopup="dialog"
            onClick={() => { lastFocused.current = document.activeElement; setPaletteOpen(true); }}>
            <FiSearch aria-hidden="true" />
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button type="button" className="topbar-theme" onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            {dark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
        </div>

        <div className="stage-inner">
          {children}
          <footer className="stage-footer">
            <span>© {new Date().getFullYear()} {me.name || 'Tanvir Ahammad'}</span>
            <span className="mono">{[me.role, me.location].filter(Boolean).join(' · ')}</span>
            <button type="button" className="footer-top" onClick={() => {
              const behavior = reducedMotion() ? 'auto' : 'smooth';
              if (window.innerWidth > 760) stageRef.current?.scrollTo({ top: 0, behavior });
              else window.scrollTo({ top: 0, behavior });
            }}>
              Back to top ↑
            </button>
          </footer>
        </div>
      </main>

      {/* RIGHT — navigation, flush to the right edge */}
      <aside className="nav-rail" aria-label="Site navigation and shortcuts">
        <div className="rail-block rail-anim">
          <p className="mono rail-label">Navigate</p>
          {navList('rail-nav', 'Primary')}
        </div>

        <div className="rail-block rail-cta rail-anim">
          <p className="mono rail-label">Next project</p>
          <p className="cta-title">From idea to a working product.</p>
          <Link className="btn" href="/#contact"
            onClick={event => { if (isHome) { event.preventDefault(); goTo('/#contact'); } }}>
            Let’s talk <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="rail-block rail-find rail-anim">
          <p className="mono rail-label">Find me on</p>
          <a className="find-row" href={githubUrl} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" />
            <span><b>GitHub</b><small>@tanvirGHD</small></span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
          {social.filter(([key]) => key !== 'github').map(([key, text, Icon]) => (
            <a key={key} className="find-row" href={me[key]} target="_blank" rel="noreferrer">
              <Icon aria-hidden="true" />
              <span><b>{text}</b><small>{me.name || 'Tanvir Ahammad'}</small></span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
          {me.email && (
            <a className="find-row" href={`mailto:${me.email}`} title={me.email}>
              <FiMail aria-hidden="true" />
              <span><b>Email</b><small>{me.email}</small></span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>

        <button type="button" className="rail-palette rail-anim" aria-haspopup="dialog"
          onClick={() => { lastFocused.current = document.activeElement; setPaletteOpen(true); }}>
          <FiSearch aria-hidden="true" />
          <span>Search pages & projects</span>
          <kbd>Ctrl K</kbd>
        </button>
      </aside>
    </div>

    {/* Mobile / tablet: app-style bottom navigation */}
    {navList('bottom-nav', 'Mobile')}

    {paletteOpen && (
      <div className="palette-backdrop" role="presentation"
        onMouseDown={event => event.target === event.currentTarget && setPaletteOpen(false)}>
        <div className="palette" role="dialog" aria-modal="true" aria-label="Search and navigate">
          <div className="palette-field">
            <FiSearch aria-hidden="true" />
            <input ref={paletteInput} value={query} onChange={event => { setQuery(event.target.value); setHighlight(0); }}
              onKeyDown={paletteKeys} placeholder="Jump to a section or project…"
              aria-label="Search sections and projects" autoComplete="off" />
            <kbd>Esc</kbd>
          </div>
          <ul className="palette-list" role="listbox" aria-label="Results">
            {commands.length === 0 && <li className="palette-empty">No matches for “{query}”.</li>}
            {commands.map((item, i) => (
              <li key={`${item.kind}-${item.label}`} role="option" aria-selected={i === highlight}>
                <button type="button" className={i === highlight ? 'highlight' : ''}
                  onMouseEnter={() => setHighlight(i)} onClick={() => runCommand(item)}>
                  <span>{item.label}</span>
                  <small className="mono">{item.kind}</small>
                </button>
              </li>
            ))}
          </ul>
          <p className="palette-hint mono">↑↓ navigate · Enter open · Esc close</p>
        </div>
      </div>
    )}
  </>;
}
