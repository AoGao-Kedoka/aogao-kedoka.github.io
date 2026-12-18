import './Timeline.css';

/**
 * Generic vertical timeline.
 * items: [{ key, title, subtitle, period, description, highlight }]
 */
function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map(({ key, title, subtitle, period, description, highlight }) => (
        <li key={key} className={`timeline__item ${highlight ? 'timeline__item--highlight' : ''}`}>
          <div className="timeline__header">
            <h3 className="timeline__title">{title}</h3>
            <span className="timeline__period">{period}</span>
          </div>
          {subtitle && <p className="timeline__subtitle">{subtitle}</p>}
          {description && <p className="timeline__description">{description}</p>}
        </li>
      ))}
    </ol>
  );
}

export default Timeline;
