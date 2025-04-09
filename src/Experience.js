import React from 'react';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="container mt-5">
      <h2 className="text-center mb-4">Experience</h2>
      <div className="timeline">
        <div className="timeline-item mb-4">
          <h5>TeamViewer</h5>
          <p>2023-2024</p>
          <p>Working Student: Software Developer</p>
          <p>contributing to the development of TeamViewer Frontline Spatial</p>
        </div>
        <div className="timeline-item mb-4">
          <h5>BSH Home Appliances Group</h5>
          <p>2022-2023</p>
          <p>Working Student: Software Developer</p>
          <p>building and internally releasing VR demonstration project designed for Meta Quest 2</p>
        </div>
        <div className="timeline-item mb-4">
          <h5>Software Factory</h5>
          <p>2022-2022</p>
          <p>Working Student: Software Developer</p>
          <p>C++ Development with PTC Creo Toolkit</p>
        </div>
        <div className="timeline-item mb-4">
          <h5>Technical University of Munich</h5>
          <p>2021-2022</p>
          <p>Hiwi: Software Developer</p>
          <p>Developing app-application using Django Framework</p>
        </div>
        <div className="timeline-item mb-4">
          <h5>Technical University of Munich</h5>
          <p>2020-2022</p>
          <p>Hiwi</p>
          <p>Helping students and employees with technical problems in computer science faculty</p>
        </div>

      </div>
      <div className="techstack-horizontal fixed-bottom">
        <h4>Tech Stack</h4>
        <div className="techstack-icons">
          <span className="tech-icon">Vulkan</span>
          <span className="tech-icon">OpenGL</span>
          <span className="tech-icon">Pytorch</span>
          <span className="tech-icon">Unity</span>
          <span className="tech-icon">C++</span>
          <span className="tech-icon">C#</span>
          <span className="tech-icon">Python</span>
        </div>
      </div>
    </section>
  );
}

export default Experience;