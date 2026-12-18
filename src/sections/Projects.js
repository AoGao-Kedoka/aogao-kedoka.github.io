import { useState } from 'react';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import projectCategories from '../data/projects';
import './Projects.css';

function Projects() {
  const [activeId, setActiveId] = useState(projectCategories[0].id);
  const active = projectCategories.find((c) => c.id === activeId);

  return (
    <Section id="projects" title="Projects" muted>
      <div className="projects__tabs" role="tablist">
        {projectCategories.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            aria-selected={id === activeId}
            className={`projects__tab ${id === activeId ? 'is-active' : ''}`}
            onClick={() => setActiveId(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="projects__description">{active.description}</p>
      <div className="projects__grid" role="tabpanel">
        {active.projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
