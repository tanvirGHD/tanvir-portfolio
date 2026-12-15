'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiArrowUpRight, FiCode, FiGlobe, FiLayers, FiX, FiEye } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa6';
import { readLocalImage } from '@/lib/localImages';

export function Projects({ items }) {
  const [images, setImages] = useState({});
  const [active, setActive] = useState(null);

  useEffect(() => {
    const next = {};
    items.forEach(project => {
      const local = readLocalImage('projects', project.id, 'image') || readLocalImage('projects', project.title, 'image');
      if (local) next[project.id] = local;
    });
    setImages(next);
  }, [items]);

  useEffect(() => {
    if (!active) return;
    const close = event => event.key === 'Escape' && setActive(null);
    document.addEventListener('keydown', close);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', close);
      document.body.style.overflow = '';
    };
  }, [active]);

  const tagList = value => (value || '').split(',').map(tag => tag.trim()).filter(Boolean);

  return <>
    <div className="grid">{items.map(p => {
      const storedSrc = p.image && !p.image.startsWith('/local-upload') ? p.image : '';
      const src = storedSrc || images[p.id] || images[p.title];
      const liveUrl = p.live || p.link;
      return <article key={p.id} className="card project-card">
        <div className="shot">
          <div className="project-image-placeholder"><FiLayers /><span>PROJECT PREVIEW</span><b>{p.title}</b></div>
          {src && <img src={src} alt={p.title + ' website'} loading="lazy" onError={event => { event.currentTarget.remove(); }} />}
        </div>
        <div className="project-card-body">
          <h3>{p.title}</h3>
          <p className="project-card-description">{p.description}</p>
          <div className="project-tags">{tagList(p.tags).slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="project-card-actions">
          {liveUrl && <a className="project-live-btn" href={liveUrl} target="_blank" rel="noreferrer">Live link <FiArrowUpRight /></a>}
          <button type="button" className="project-details-btn" onClick={() => setActive(p)}><FiEye /> Details</button>
        </div>
      </article>;
    })}</div>

    {active && typeof document !== 'undefined' && createPortal((() => {
      const storedSrc = active.image && !active.image.startsWith('/local-upload') ? active.image : '';
      const src = storedSrc || images[active.id] || images[active.title];
      const liveUrl = active.live || active.link;
      const links = [
        ['Live link', liveUrl, FiGlobe],
        ['GitHub', active.github, FaGithub],
        ['Frontend', active.frontend, FiCode],
        ['Backend', active.backend, FiLayers]
      ].filter(([, url]) => url);
      return <div className="project-modal-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && setActive(null)}>
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <button type="button" className="project-modal-close" onClick={() => setActive(null)} aria-label="Close project details"><FiX /></button>
          <div className="project-modal-image">
            <div className="project-image-placeholder"><FiLayers /><span>PROJECT PREVIEW</span><b>{active.title}</b></div>
            {src && <img src={src} alt={active.title + ' preview'} onError={event => { event.currentTarget.remove(); }} />}
          </div>
          <div className="project-modal-content">
            <small>{active.category}</small>
            <h2 id="project-modal-title">{active.title}</h2>
            <p>{active.description}</p>
            <div className="project-tags project-modal-tags">{tagList(active.tags).map(tag => <span key={tag}>{tag}</span>)}</div>
            {links.length > 0 && <div className="project-modal-links">{links.map(([label, url, Icon]) => <a key={label} href={url} target="_blank" rel="noreferrer"><Icon /> {label} <FiArrowUpRight /></a>)}</div>}
          </div>
        </div>
      </div>;
    })(), document.body)}
  </>;
}
