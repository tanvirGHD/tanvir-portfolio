'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi';

// Experience / education as a plain ledger: period, role, organisation.
// No cards, no decoration — the record speaks for itself.
export function Timeline({ items = [] }) {
  if (!items.length) return null;
  return (
    <ol className="ledger resume-ledger">
      {items.map(item => (
        <li key={item.id || item.title} data-reveal>
          <span className="mono ledger-period">{item.period || ''}</span>
          <div className="ledger-body">
            <h3>{item.title}</h3>
            {(item.company || item.organization) && <p className="ledger-org">{item.company || item.organization}</p>}
            {item.description && <p>{item.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

// Services as a selectable list: titles first, detail only on click,
// opened with a smooth GSAP height/fade.
export function Services({ items = [] }) {
  const [open, setOpen] = useState(-1);
  const panelRef = useRef(null);

  useEffect(() => {
    if (open < 0 || !panelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tween = gsap.fromTo(panelRef.current,
      { height: 0, opacity: 0 },
      { height: 'auto', opacity: 1, duration: .45, ease: 'power3.out', clearProps: 'height,opacity' });
    return () => tween.kill();
  }, [open]);

  if (!items.length) return null;
  return (
    <div className="accordion">
      {items.map((service, i) => {
        const expanded = open === i;
        return (
          <div key={service.id || service.title} data-reveal
            className={`accordion-item${expanded ? ' open' : ''}`}>
            <h3>
              <button type="button" aria-expanded={expanded}
                aria-controls={`service-panel-${i}`} id={`service-button-${i}`}
                onClick={() => setOpen(expanded ? -1 : i)}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="accordion-title">{service.title}</span>
                {expanded ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
              </button>
            </h3>
            {expanded && (
              <div id={`service-panel-${i}`} role="region" aria-labelledby={`service-button-${i}`}
                className="accordion-panel" ref={panelRef}>
                <p>{service.description}</p>
                <Link href="/#contact" className="text-link">
                  Discuss a project <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
