import React from 'react';
import { Link } from 'react-router-dom';
import './Projects.css'; // Importing a CSS file for styling

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-container">
        <div className="project-card">
          <h3>Projects</h3>
          <p>Projects in computer graphics, computer vision, deep learning, and XR.</p>
          <Link to="/project-details" className="btn btn-primary">Learn More</Link>
        </div>
        <div className="project-card">
          <h3>GameDev</h3>
          <p>Projects related to game development including GameJam, Prototypes</p>
          <Link to="/games-details" className="btn btn-primary">Explore Games</Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;