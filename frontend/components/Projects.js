'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { FiArrowDown, FiArrowRight, FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import LocalImage from './LocalImage';
import { tagList, withSlugs } from '@/lib/slug';

const PREFERRED = ['Full-Stack', 'Shopify', 'Squarespace'];
const INITIAL = 3;

function useProjects(items) {
  const projects = useMemo(() => withSlugs(items), [items]);
  const categories = useMemo(() => {
    const present = [...new Set(projects.map(p => p.category).filter(Boolean))];
    return [...PREFERRED.filter(c => present.includes(c)), ...present.filter(c => !PREFERRED.includes(c))];
  }, [projects]);
  return { projects, categories };
}

// The first three shown: one Full-Stack, one Shopify, one Squarespace,
// so the opening view represents all of his work.
function openingThree(projects, categories) {
  const picked = [];
  categories.forEach(category => {
    const first = projects.find(p => p.category === category && !picked.includes(p));
    if (first && picked.length < INITIAL) picked.push(first);
  });
  projects.forEach(p => {
    if (picked.length < INITIAL && !picked.includes(p)) picked.push(p);
  });
  return picked;
}

function CategoryFilter({ categories, projects, category, setCategory }) {
  const countFor = c => c === 'All' ? projects.length : projects.filter(p => p.category === c).length;
  return (
    <div className="filter-row" role="group" aria-label="Show projects by category">
      {['All', ...categories].map(c => (
        <button key={c} type="button" aria-pressed={category === c}
          className={`filter-btn${category === c ? ' active' : ''}`}
          onClick={() => setCategory(c)}>
          {c}<span className="mono">{countFor(c)}</span>
        </button>
      ))}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const image = project.image && !project.image.startsWith('/local-upload') ? project.image : '';
  const tags = tagList(project.tags);
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <span className="project-media" aria-hidden="true">
        <span className="project-placeholder">
          <span className="placeholder-top mono">
            <span>{project.category}</span>
            <span>{String(index + 1).padStart(2, '0')}</span>
          </span>
          <b>{project.title}</b>
          {tags.length > 0 && (
            <span className="placeholder-tags mono">{tags.join(' · ')}</span>
          )}
          <span className="placeholder-rule" />
          <span className="placeholder-foot mono">Case study <FiArrowUpRight /></span>
        </span>
        <LocalImage type="projects" id={project.id} title={project.title}
          src={image} alt="" className="project-image" />
      </span>
      <span className="project-body">
        <span className="project-title-row">
          <b>{project.title}</b>
          <FiArrowUpRight aria-hidden="true" />
        </span>
        {project.description && <span className="project-desc">{project.description}</span>}
        <span className="project-foot mono">
          <span>{project.category}</span>
          <span>{tags.join(' · ')}</span>
        </span>
      </span>
    </Link>
  );
}

// Projects with filter buttons. Only three show at first (one per
// category); "Read more" expands the rest in place with a GSAP stagger.
// Filtering a category shows that category, read-more included when
// there are more than three.
export function ProjectCards({ items, showFilter = true, startExpanded = false }) {
  const { projects, categories } = useProjects(items);
  const [category, setCategory] = useState('All');
  const [expanded, setExpanded] = useState(startExpanded);
  const gridRef = useRef(null);
  const firstRender = useRef(true);

  const filtered = category === 'All' ? projects : projects.filter(p => p.category === category);
  const visible = expanded
    ? filtered
    : category === 'All'
      ? openingThree(projects, categories)
      : filtered.slice(0, INITIAL);
  const hiddenCount = filtered.length - visible.length;

  // Smooth GSAP entrance whenever the visible set changes (filter /
  // read more / show less) — never on first paint, content starts visible.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = gridRef.current?.querySelectorAll('.project-card');
    if (!cards?.length) return;
    const tween = gsap.fromTo(cards,
      { y: 26, opacity: 0, scale: .985 },
      {
        y: 0, opacity: 1, scale: 1, duration: .55, stagger: .055,
        ease: 'power3.out', clearProps: 'transform,opacity'
      });
    return () => tween.kill();
  }, [category, expanded]);

  function chooseCategory(next) {
    setCategory(next);
    setExpanded(startExpanded);
  }

  return (
    <div className="project-cards-wrap">
      {showFilter && (
        <CategoryFilter categories={categories} projects={projects}
          category={category} setCategory={chooseCategory} />
      )}
      <p className="sr-only" role="status">
        Showing {visible.length} of {filtered.length} projects{category !== 'All' ? ` in ${category}` : ''}
      </p>
      {visible.length === 0
        ? <p className="empty-state">No projects in this category yet.</p>
        : (
          <ul className="project-grid" ref={gridRef}>
            {visible.map(project => (
              <li key={project.id || project.slug}>
                <ProjectCard project={project} index={projects.indexOf(project)} />
              </li>
            ))}
          </ul>
        )}
      {(hiddenCount > 0 || (expanded && !startExpanded && filtered.length > INITIAL)) && (
        <p className="view-all-row">
          <button type="button" className="btn ghost read-more"
            aria-expanded={expanded}
            onClick={() => setExpanded(open => !open)}>
            {expanded
              ? <>Show less <FiArrowUp aria-hidden="true" /></>
              : <>Read more — {hiddenCount} more project{hiddenCount === 1 ? '' : 's'} <FiArrowDown aria-hidden="true" /></>}
          </button>
          {!expanded && (
            <Link href="/projects" className="text-link">
              All projects page <FiArrowRight aria-hidden="true" />
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

// Compact index rows — still used for related projects on case pages.
export function ProjectIndex({ items }) {
  const { projects, categories } = useProjects(items);
  const [category, setCategory] = useState('All');
  const filtered = category === 'All' ? projects : projects.filter(p => p.category === category);

  return (
    <div className="project-index">
      <CategoryFilter categories={categories} projects={projects}
        category={category} setCategory={setCategory} />
      <p className="sr-only" role="status">
        Showing {filtered.length} of {projects.length} projects{category !== 'All' ? ` in ${category}` : ''}
      </p>
      {filtered.length === 0
        ? <p className="empty-state">No projects in this category yet.</p>
        : (
          <ol className="index-list">
            {filtered.map(project => {
              const number = projects.indexOf(project) + 1;
              return (
                <li key={project.id || project.slug}>
                  <Link href={`/projects/${project.slug}`} className="index-row">
                    <span className="mono index-number">{String(number).padStart(2, '0')}</span>
                    <span className="index-main">
                      <b>{project.title}</b>
                      <small>{tagList(project.tags).join(' · ') || project.category}</small>
                    </span>
                    <span className="mono index-category">{project.category}</span>
                    <FiArrowUpRight className="index-arrow" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
    </div>
  );
}
