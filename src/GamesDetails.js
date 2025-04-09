import React from 'react';
import ProjectCard from './components/ProjectCard';

function GamesDetails() {
  return (
    <section id="games-details" className="container mt-5">
      <h2 className="text-center mb-5">GAMES</h2>
      <div className="row">
        <ProjectCard 
          image="imgs/flipcardvr.png" 
          title="FlipcardVR" 
          description="Memorize card in VR, dodge lasers, climb around and have fun" 
          tags={['Game Jam']} 
          link="https://github.com/AoGao-Kedoka/vulkan-volumetric-renderer" 
        />
        <ProjectCard 
          image="imgs/museum.png" 
          title="Museum Vandals" 
          description="In our game you walk trough a VR museum, can learn about historical artwork and enhance your general learnings. You can be very creative and express yourself with grafitti. " 
          tags={['3D Interaction']} 
        />
        <ProjectCard 
          image="imgs/ar-alchemy.png" 
          title="AR-Alchemy" 
          description="An AR adaptation based on little alchemy. Players start with basic elements and try to achieve the final goal by combining different elements. Put two markers with elements and one empty marker under the screen, the new element will be generated on the empty marker if the combination exists. " 
          tags={['AR']} 
          link="https://github.com/AoGao-Kedoka/AR-Alchemy"
        />
        <ProjectCard
          image="imgs/demo.gif"
          title="Dynamic Cam Split"
          description="Prototype for dynamic vertical split-screen system for local multiplayer."
          tags={['Tools', 'Rendering']} 
          link="https://github.com/AoGao-Kedoka/DynamicCamSplit/tree/main"
          ></ProjectCard>
        <ProjectCard
          image="imgs/amplify.png"
          title="Amplify"
          description="Amplify is about clicking the traffic lights to prevent traffic accidents! You have X amount of time to run the city. If the timer runs out, the game is over."
          tags={['Game Jam']} 
          ></ProjectCard>
        <ProjectCard
          image="imgs/override_city.png"
          title="Override City"
          description="Gamejam project, Rewarded Best graphics "
          tags={['Game Jam']} 
          link="https://github.com/lNoro/NonameNogame"
          ></ProjectCard>
      </div>
    </section>
  );
}

export default GamesDetails;