'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Privacy-first pageview tracker. Sends only the path and a random
// anonymous visitor id (generated and kept in this browser's
// localStorage; the backend stores just a hash of it). No IP, no
// user agent, no referrer. Skips the admin area entirely and honours
// Do Not Track. Fires on first load and on every route change.
export default function Tracker() {
  const pathname = usePathname();
  const lastSent = useRef('');

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    if (lastSent.current === pathname) return;
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

    let visitor = '';
    try {
      visitor = localStorage.getItem('portfolio-visitor') || '';
      if (!visitor) {
        visitor = (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
        localStorage.setItem('portfolio-visitor', visitor);
      }
    } catch {
      return; // storage unavailable — do not track
    }

    lastSent.current = pathname;
    const payload = JSON.stringify({ path: pathname, visitor });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/analytics/pageview', new Blob([payload], { type: 'application/json' }));
      } else {
        fetch('/api/analytics/pageview', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: payload, keepalive: true
        }).catch(() => {});
      }
    } catch { /* analytics must never break the page */ }
  }, [pathname]);

  return null;
}
