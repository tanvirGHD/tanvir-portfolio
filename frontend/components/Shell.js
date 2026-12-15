'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import tanvirPhoto from '@/assets/tanvir.png';
import { readLocalImage } from '@/lib/localImages';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { FiHome, FiUser, FiBriefcase, FiLayers, FiCpu, FiGrid, FiMail, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa6';

const NAV = [['home','Home',FiHome],['about','About',FiUser],['resume','Resume',FiBriefcase],['services','Services',FiLayers],['skills','Skills',FiCpu],['projects','Projects',FiGrid],['contact','Contact',FiMail]];

export default function Shell({ me, children }) {
  const [active, setActive] = useState('home'), [open, setOpen] = useState(false), [dark, setDark] = useState(true);
  const [clock, setClock] = useState('--:--');
  const [profilePhoto, setProfilePhoto] = useState('');
  const [available, setAvailable] = useState(true);
  const [lifecycleStep, setLifecycleStep] = useState(0);
  const smoother = useRef(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== 'light');
    const savedPhoto = typeof me.photo === 'string' && (/^https:\/\//i.test(me.photo) || me.photo.startsWith('/uploads/'));
    const localPhoto = savedPhoto ? '' : readLocalImage('profile', me.id, 'photo') || readLocalImage('profile', me.name, 'photo');
    if (localPhoto) setProfilePhoto(localPhoto);
    const updateClock = () => setClock(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()));
    updateClock();
    const clockTimer = setInterval(updateClock, 30000);
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (window.innerWidth >= 1100) {
        smoother.current = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.15, effects: false, normalizeScroll: true });
      }
      gsap.from('.profile', { x: -48, autoAlpha: 0, duration: 1, ease: 'power2.out' });
      gsap.from('.intro > *', { y: 36, autoAlpha: 0, stagger: .1, duration: .85, ease: 'power2.out' });
      gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { y: 42, autoAlpha: 0, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.to('.timeline-progress', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#smooth-content', start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.timeline-drift', { y: -24, ease: 'none', scrollTrigger: { trigger: '#smooth-content', start: 'top top', end: 'bottom bottom', scrub: 1 } });
      return () => { smoother.current?.kill(); smoother.current = null; };
    });

    const spies = NAV.map(([id]) => ScrollTrigger.create({ trigger: '#' + id, start: 'top 45%', end: 'bottom 45%', onToggle: s => s.isActive && setActive(id) }));
    const heroScrollLinks = [
      ...Array.from(document.querySelectorAll('.introduce-pill')).map(el => [el, 'home']),
      ...Array.from(document.querySelectorAll('.project-scroll')).map(el => [el, 'projects'])
    ];
    const heroLinkHandlers = heroScrollLinks.map(([el, id]) => {
      const handler = event => {
        event.preventDefault();
        if (smoother.current) smoother.current.scrollTo('#' + id, true, 'top top');
        else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      el.addEventListener('click', handler);
      return [el, handler];
    });
    return () => {
      heroLinkHandlers.forEach(([el, handler]) => el.removeEventListener('click', handler));
      spies.forEach(s => s.kill()); mm.revert(); ScrollTrigger.getAll().forEach(t => t.kill()); clearInterval(clockTimer);
    };
  }, []);

  useEffect(() => {
    const lifecycleTimer = setInterval(() => setLifecycleStep(step => (step + 1) % 5), 2600);
    return () => clearInterval(lifecycleTimer);
  }, []);

  function go(e, id) {
    e.preventEvent?.();
    e.preventDefault(); setOpen(false);
    if (smoother.current) smoother.current.scrollTo('#' + id, true, 'top top');
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function toggle() {
    const mode = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = mode; setDark(!dark);
    try { localStorage.mode = mode; } catch {}
  }
  const links = label => NAV.map(([id, name, Icon]) => <a key={id} href={'#' + id} onClick={e => go(e, id)} aria-label={name} title={name} aria-current={active === id ? 'true' : undefined}><Icon />{label && name}</a>);
  const social = [['github', FaGithub], ['linkedin', FaLinkedinIn], ['facebook', FaFacebookF]].map(([k, I]) => me[k]
    ? <a key={k} href={me[k]} aria-label={k} target="_blank" rel="noreferrer"><I /></a>
    : <span key={k} className="social-placeholder" aria-label={k} title={k}><I /></span>);
  const uploadedPhoto = typeof me.photo === 'string' && (/^https:\/\//i.test(me.photo) || me.photo.startsWith('/uploads/'));
  const photoSrc = uploadedPhoto ? me.photo : profilePhoto || tanvirPhoto;

  const lifecycle = [
    { label: 'Plan', code: 'plan(requirements)', output: '✓ scope ready' },
    { label: 'Design', code: 'ui = createDesign()', output: '✓ interface ready' },
    { label: 'Build', code: 'build<Product />', output: '✓ product compiled' },
    { label: 'Test', code: 'npm run test', output: '✓ 18 tests passed' },
    { label: 'Deploy', code: 'deploy(production)', output: '✓ live worldwide' }
  ];
  const currentLifecycle = lifecycle[lifecycleStep];

  return <>
    <aside className="profile">
      <div className="who"><span><b className="logo">{me.name || 'Tanvir'}</b><small>{me.role}</small></span><span className="status-dot" aria-label="Available" /></div>
      <div className="photo"><Image src={photoSrc} alt={me.name || 'Tanvir Ahammad'} fill sizes="(max-width: 1099px) 60vw, 250px" priority /></div>
      <p className="mail">{me.email}<br />{me.location}</p>
      <div className="social">{social}</div>
      <div className="profile-status" aria-label="Live coding panel">
        <div className="status-time"><div><small>{me.location || 'Dhaka, Bangladesh'}</small><span>Local time</span></div><b>{clock}</b></div>
        <button type="button" className={'status-toggle ' + (available ? 'is-available' : 'is-busy')} onClick={() => setAvailable(value => !value)}>
          <span className="status-orb" />
          <span><small>{available ? 'Available for work' : 'Currently focused'}</small><b>{available ? 'Let’s build something' : 'Replying soon'}</b></span>
        </button>
        <div className="code-window" key={lifecycleStep} aria-label="Software development lifecycle">
          <div className="code-dots"><i /><i /><i /></div>
          <div className="lifecycle-label"><span>{currentLifecycle.label}</span><b>{String(lifecycleStep + 1).padStart(2, '0')} / 05</b></div>
          <div className="code-line lifecycle-code"><span>$</span> {currentLifecycle.code}<i /></div>
          <div className="code-output">{currentLifecycle.output}</div>
          <div className="lifecycle-tabs">{lifecycle.map((item, index) => <i key={item.label} className={index === lifecycleStep ? 'active' : ''} />)}</div>
        </div>
      </div>
      <a className="btn profile-hire" href="#contact" onClick={e => go(e, 'contact')}><FiMail /> Hire me</a>
    </aside>
    <div className="tools">
      <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <FiSun /> : <FiMoon />}</button>
      <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
    </div>
    <nav className="rail" aria-label="Section navigation">{links(false)}</nav>
    <div className={'drawer' + (open ? ' open' : '')}>
      <p className="drawer-title">Menu</p><nav>{links(true)}</nav><div className="social">{social}</div>
    </div>
    <div id="smooth-wrapper"><div id="smooth-content">
      <div className="timeline-track" aria-hidden="true"><span className="timeline-drift" /><span className="timeline-progress" /></div>
      <main>{children}</main>
    </div></div>
  </>;
}
