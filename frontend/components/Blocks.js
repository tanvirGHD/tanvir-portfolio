import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { parseBlocks } from '@/lib/blog';

// Renders CMS content blocks (heading / paragraph / button / image /
// list). Used for blog article bodies and for the extra blocks the
// admin can add to any homepage section. All text is rendered as
// text — never as raw HTML — so CMS content cannot inject markup.
export function BlockList({ blocks, className = '' }) {
  const list = parseBlocks(blocks);
  if (!list.length) return null;
  return (
    <div className={`cms-blocks ${className}`}>
      {list.map((block, i) => {
        const key = block.id || `${block.kind}-${i}`;
        switch (block.kind) {
          case 'heading':
            return block.text ? <h3 key={key} className="cms-block-heading">{block.text}</h3> : null;
          case 'button':
            return block.label && block.href ? (
              <p key={key} className="cms-block-button">
                {/^https?:\/\//i.test(block.href)
                  ? <a className="btn" href={block.href} target="_blank" rel="noreferrer">{block.label} <FiArrowRight aria-hidden="true" /></a>
                  : <Link className="btn" href={block.href}>{block.label} <FiArrowRight aria-hidden="true" /></Link>}
              </p>
            ) : null;
          case 'image':
            return block.image ? (
              <figure key={key} className="cms-block-image">
                {/* CMS-provided URL; plain img keeps any host working. */}
                <img src={block.image} alt={block.text || ''} loading="lazy" decoding="async" />
                {block.text && <figcaption>{block.text}</figcaption>}
              </figure>
            ) : null;
          case 'list': {
            const items = String(block.items || block.text || '')
              .split('\n').map(item => item.trim()).filter(Boolean);
            return items.length ? (
              <ul key={key} className="cms-block-list">
                {items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            ) : null;
          }
          default:
            return block.text ? <p key={key} className="cms-block-paragraph">{block.text}</p> : null;
        }
      })}
    </div>
  );
}

// Extra admin-added blocks for one homepage section, in CMS order.
export function SectionBlocks({ blocks = [], section }) {
  const mine = blocks
    .filter(block => block.section === section)
    .sort((a, b) => (+a.order || 0) - (+b.order || 0));
  if (!mine.length) return null;
  return (
    <div className="section-blocks" data-reveal>
      <BlockList blocks={mine} />
    </div>
  );
}
