'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Arrow keys move between case studies; Esc returns to the index.
export default function ProjectKeys({ prev, next }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = event => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowLeft' && prev) router.push(`/projects/${prev}`);
      if (event.key === 'ArrowRight' && next) router.push(`/projects/${next}`);
      if (event.key === 'Escape') router.push('/projects');
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [prev, next, router]);
  return null;
}
