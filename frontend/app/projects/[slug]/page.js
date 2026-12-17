import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import LocalImage from '@/components/LocalImage';
import ProjectKeys from '@/components/ProjectKeys';
import { getContent } from '@/lib/content';
import { tagList, withSlugs } from '@/lib/slug';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa6';

export const dynamic = 'force-dynamic';

async function findProject(slug) {
  const d = await getContent();
  const projects = withSlugs(d.projects);
  const index = projects.findIndex(p => p.slug === slug);
  return { d, projects, index, project: projects[index] };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { project } = await findProject(slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: project.title,
    description: project.description || `${project.title} — ${project.category} project by Tanvir Ahammad.`
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { d, projects, index, project } = await findProject(slug);
  if (!project) notFound();

  const me = d.profile[0] || {};
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const related = projects.filter(p => p.category === project.category && p.slug !== project.slug).slice(0, 4);
  const image = project.image && !project.image.startsWith('/local-upload') ? project.image : '';
  const links = [
    ['Live site', project.live || project.link, FiArrowUpRight],
    ['GitHub', project.github, FaGithub],
    ['Frontend', project.frontend, FiArrowUpRight],
    ['Backend', project.backend, FiArrowUpRight]
  ].filter(([, url]) => url);

  return (
    <Shell me={me} projects={projects} summary={summarize(d)}>
      <ProjectKeys prev={prev?.slug} next={next?.slug} />

      <article className="case">
        <p className="case-breadcrumb mono">
          <Link href="/#projects"><FiArrowLeft aria-hidden="true" /> All projects</Link>
          <span aria-hidden="true">/</span>
          <span>{String(index + 1).padStart(2, '0')} of {String(projects.length).padStart(2, '0')}</span>
        </p>

        <header className="case-head">
          <p className="mono page-label">{project.category}</p>
          <h1>{project.title}</h1>
          {project.description && <p className="lead">{project.description}</p>}
        </header>

        <div className="case-media">
          <LocalImage type="projects" id={project.id} title={project.title}
            src={image} alt={`${project.title} website`} className="case-image" />
          {!image && (
            <div className="case-placeholder" aria-hidden="true">
              <span className="mono">{project.category}</span>
              <b>{project.title}</b>
              <small className="mono">{tagList(project.tags).join(' · ')}</small>
            </div>
          )}
        </div>

        <div className="case-grid">
          <dl className="case-meta">
            <div><dt className="mono">Category</dt><dd>{project.category}</dd></div>
            {tagList(project.tags).length > 0 && (
              <div>
                <dt className="mono">Stack</dt>
                <dd>
                  <ul className="tag-list">
                    {tagList(project.tags).map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                </dd>
              </div>
            )}
            {links.length > 0 && (
              <div>
                <dt className="mono">Links</dt>
                <dd className="case-links">
                  {links.map(([label, url, Icon]) => (
                    <a key={label} href={url} target="_blank" rel="noreferrer">
                      {label} <Icon aria-hidden="true" />
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          <div className="case-body">
            <h2 className="sub-head mono">About this project</h2>
            <p>{project.description}</p>
            <p>
              Built as part of my {project.category} work
              {tagList(project.tags).length > 0 && <> using {tagList(project.tags).join(', ')}</>}.
              {' '}If you are planning something similar, I can walk you through the approach.
            </p>
            <Link href="/#contact" className="text-link">
              Start a similar project <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <section className="stage-section" aria-labelledby="related-heading">
            <div className="stage-section-head">
              <h2 id="related-heading">More {project.category}</h2>
              <Link href="/#projects" className="text-link">All projects <FiArrowRight aria-hidden="true" /></Link>
            </div>
            <ol className="index-list">
              {related.map(item => (
                <li key={item.slug}>
                  <Link href={`/projects/${item.slug}`} className="index-row">
                    <span className="mono index-number">{String(projects.indexOf(item) + 1).padStart(2, '0')}</span>
                    <span className="index-main">
                      <b>{item.title}</b>
                      <small>{tagList(item.tags).join(' · ') || item.category}</small>
                    </span>
                    <span className="mono index-category">{item.category}</span>
                    <FiArrowUpRight className="index-arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        <nav className="case-pager" aria-label="More projects">
          {prev
            ? <Link href={`/projects/${prev.slug}`} className="pager-link">
                <span className="mono"><FiArrowLeft aria-hidden="true" /> Previous</span>
                <b>{prev.title}</b>
              </Link>
            : <span />}
          {next
            ? <Link href={`/projects/${next.slug}`} className="pager-link pager-next">
                <span className="mono">Next <FiArrowRight aria-hidden="true" /></span>
                <b>{next.title}</b>
              </Link>
            : <span />}
        </nav>
        <p className="mono case-keys">← → move between projects · Esc back to index</p>
      </article>
    </Shell>
  );
}
