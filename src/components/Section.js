import './Section.css';

function Section({ id, title, subtitle, children, muted = false }) {
  return (
    <section id={id} className={`section ${muted ? 'section--muted' : ''}`}>
      <div className="container">
        <h2 className="section__title">{title}</h2>
        {subtitle && <p className="section__subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export default Section;
