'use client';
import { FiArrowDown } from 'react-icons/fi';

// Premium rotating circular badge on the right of the home hero —
// a nod to the circular "MY PROJECTS" ring on Tanvir's original
// site. Clicking scrolls the centre column to Projects. Rotation
// pauses on hover/focus and stops entirely for reduced-motion users
// (see globals.css); the button stays fully usable either way.
export default function RotatingBadge() {
  function goToProjects() {
    const target = document.getElementById('projects');
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.pushState(null, '', '/#projects');
  }

  return (
    <button type="button" className="rotating-badge" data-reveal
      onClick={goToProjects} aria-label="Scroll to projects">
      <svg className="rotating-badge-ring" viewBox="0 0 160 160" aria-hidden="true">
        <defs>
          <path id="badgeTextPath" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
        </defs>
        <text>
          <textPath href="#badgeTextPath">VIEW PROJECTS • TANVIR AHAMMAD • </textPath>
        </text>
      </svg>
      <span className="rotating-badge-centre" aria-hidden="true">
        <FiArrowDown />
      </span>
    </button>
  );
}
