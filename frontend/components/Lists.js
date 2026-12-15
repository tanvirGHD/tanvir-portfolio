export const Timeline = ({ items }) => <div className="timeline-list">{items.map(x => <article key={x.id} className={'timeline-item' + (x.period ? '' : ' timeline-item-no-period')}>
  {x.period && <time>{x.period}</time>}
  <div><h3>{x.title}</h3><b>{x.company || x.organization}</b>{x.description && <p>{x.description}</p>}</div>
</article>)}</div>;
export const Services = ({ items }) => <div className="service-list">{items.map((x, i) => <article key={x.id} className="service-card"><span className="service-index">{String(i + 1).padStart(2, '0')}</span><div><h3>{x.title}</h3><p>{x.description}</p></div></article>)}</div>;
