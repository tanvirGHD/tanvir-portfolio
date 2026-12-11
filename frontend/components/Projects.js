'use client';
import { useEffect, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { readLocalImage } from '@/lib/localImages';
export function Projects({ items }) {
  const [images, setImages] = useState({});
  useEffect(() => {
    const next = {};
    items.forEach(project => {
      const local = readLocalImage('projects', project.id, 'image') || readLocalImage('projects', project.title, 'image');
      if (local) next[project.id] = local;
    });
    setImages(next);
  }, [items]);

  return <div className="grid">{items.map(p => {
    const src = images[p.id] || p.image;
    return <article key={p.id} className="card">
      <div className="shot">{src ? <img src={src} alt={p.title + ' website'} loading="lazy" /> : <span>{p.title?.slice(0, 1)}</span>}</div>
      <h3>{p.title}</h3><p>{p.description}</p><small>{p.tags}</small>
      {p.link && <a href={p.link} target="_blank" rel="noreferrer">Visit site <FiArrowUpRight /></a>}
    </article>;
  })}</div>;
}
