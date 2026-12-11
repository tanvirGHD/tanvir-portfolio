'use client';
import { useState } from 'react';
import { Skills } from './Skills';
import { Projects } from './Projects';

export function Filter({ items, field, kind }) {
  if (kind === 'skills') {
    return <Skills items={items} />;
  }

  const groups = ['Full-Stack', 'Shopify', 'Squarespace'].filter(category =>
    items.some(item => item[field] === category)
  );
  const [on, setOn] = useState(groups[0] || 'All');
  const list = items.filter(item => item[field] === on);

  return <>
    <div className="tabs project-tabs" aria-label="Project categories">
      {groups.map(category => (
        <button
          key={category}
          type="button"
          className={'btn ' + (category === on ? '' : 'ghost')}
          onClick={() => setOn(category)}
        >
          {category}
        </button>
      ))}
    </div>
    <Projects items={list} />
  </>;
}
