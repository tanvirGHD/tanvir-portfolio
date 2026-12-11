'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { FiMoon } from 'react-icons/fi';
export default function Header() {
  const path = usePathname();
  useEffect(() => { // squares light up under the cursor
    const move = e => { const s = document.documentElement.style; s.setProperty('--x', e.clientX + 'px'); s.setProperty('--y', e.clientY + 'px'); };
    addEventListener('pointermove', move); return () => removeEventListener('pointermove', move);
  }, []);
  const toggle = () => { const d = document.documentElement.dataset; d.theme = d.theme === 'dark' ? 'light' : 'dark'; try { localStorage.theme = d.theme; } catch {} };
  return <header><Link href="/" className="logo">Tanvir</Link>
    <nav>{['about','skills','projects','services','contact'].map(p => <Link key={p} href={'/' + p} aria-current={path === '/' + p ? 'page' : undefined}>{p[0].toUpperCase() + p.slice(1)}</Link>)}</nav>
    <button className="btn ghost" onClick={toggle} aria-label="Change colour theme"><FiMoon /></button></header>;
}
