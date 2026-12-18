import Tag from './Tag';
import './ProjectCard.css';

function ProjectCard({ title, description, image, imageScale = 1, tags = [], link }) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <img
          src={image}
          alt={title}
          loading="lazy"
          style={{ width: `${imageScale * 100}%` }}
        />
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>
        <div className="project-card__tags">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        {link && (
          <a className="project-card__link" href={link} target="_blank" rel="noopener noreferrer">
            View source →
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
