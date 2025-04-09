import React from 'react';

function ProjectCard({ image, title, description, tags, link }) {
  return (
    <div className="col-md-6 mb-4" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="project-card" style={{ border: 'none', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <img src={image} alt={title} className="project-image" />
        <div className="project-content" style={{ flexGrow: 1 }}>
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="project-tags">
            {tags.map((tag, index) => (
              <p
                key={index}
                className={`project-tag badge ${tag === 'Volumetric Rendering' ? 'bg-secondary' : 'bg-primary'} text-white`}
                style={{ fontSize: '0.85rem', padding: '0.2rem 0.5rem', marginRight: '0.5rem', borderRadius: '0.25rem' }}
              >
                {tag}
              </p>
            ))}
          </div>
        </div>
        {link && (
          <a href={link} className="btn btn-outline-primary mt-2" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem', alignSelf: 'flex-start' }} target="_blank" rel="noopener noreferrer">View Source Code</a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;