import React from 'react';
import './ProjectDetails.css';
import ProjectCard from './components/ProjectCard';

function ProjectDetails() {
  return (
    <section id="project-details" className="container mt-5">
      <h2 className="text-center mb-5">PROJECTS</h2>
      <div className="row">
        <ProjectCard 
          image="imgs/volumetric.png" 
          title="Vulkan Volumetric Renderer" 
          description="A volumetric renderer written in Vulkan including Smoke and Fluid Simulation. Pure SDF rendering in compute shader." 
          tags={['Volumetric rendering', 'Vulkan', 'C++']} 
          link="https://github.com/AoGao-Kedoka/vulkan-volumetric-renderer" 
        />
        <ProjectCard
          image = "imgs/ngp.png" 
          title="Hypernetwork for Hash-Grid Representations​" 
          description="Developed architectures that can perform downstream tasks on hashgrid encoding representations​ (NGP)" 
          tags={['Deep Learning', '3D Computer Vision', 'Python']} 
        ></ProjectCard>
        <ProjectCard
          image = "imgs/votenet.png" 
          title="Modifying VoteNet" 
          description="Integrating PointMixup, Minkowski Engine and DepthContrast Self-Supervised Pretraining into VoteNet" 
          tags={['Deep Learning', '3D Computer Vision', 'Python']} 
        ></ProjectCard>
        <ProjectCard
          image = "imgs/xrlib.png"
          title="XRLib" 
          description="personal library aimed at accelerating the development of XR applications without the use of a traditional game engine." 
          tags={['Vulkan', 'OpenXR', 'C++']} 
          link= "https://github.com/AoGao-Kedoka/XRLib_Renderer"
        ></ProjectCard>
        <ProjectCard
          image = "imgs/hullcurving.png"
          title="3D Reconstruction using Hull Curving" 
          description="3D Mesh reconstruction with RGB input and ArUco marker pose estimation. Written in C++ with OpenCV " 
          tags={['Computer Vision', 'C++']}
          > </ProjectCard>
          <ProjectCard
          image="imgs/bachelor_thesis.png"
          title="Bachelor Thesis" 
          description="An Augmented Reality based interactive humanoid Robot teleoperation digital twin system in medical care. An Unity Project for HMD usage made with MRTK2. " 
          tags={['HCI', 'Unity', 'C#']}
          >
          </ProjectCard>
          <ProjectCard
          image="imgs/reviewAR.gif"
          title="Review AR" 
          description="Google's ARCore Hackathon project. An AR Android App overlaying business reviewing informations in the AR scene. Build with latest Geospatial API from ARFoundation Extension. " 
          tags={['ARCore', 'Unity', 'C#']}
          link="https://github.com/AoGao-Kedoka/ReviewAR"
          ></ProjectCard>
      </div>
    </section>
  );
}

export default ProjectDetails;