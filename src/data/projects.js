// Project catalogue grouped into categories. Each category renders as a tab
// in the Projects section. `imageScale` (0–1) shrinks images that would
// otherwise look oversized in the card.

const GITHUB = 'https://github.com/AoGao-Kedoka';

const projectCategories = [
  {
    id: 'academic',
    label: 'Academic & Personal',
    description:
      'Selected work in computer graphics, vision, deep learning and XR from university and personal exploration.',
    projects: [
      {
        title: 'Varying Step Size Ray Marching with Denoising for Direct Volume Rendering',
        description:
          'Master Thesis. A real-time volume rendering system with varying step size ray marching and denoising. Screen-spaced denoisers, spatio-temporal denoiser and real-time neural denoiser are implemented and compared.',
        image: 'imgs/thesis.png',
        tags: ['Volume Rendering', 'Vulkan', 'C++', 'GLSL', 'Denoising', 'Ray Marching'],
        link: `${GITHUB}/DDVR`,
      },
      {
        title: 'Vulkan Volume Renderer',
        description:
          'A volume renderer written in Vulkan including Smoke and Fluid Simulation. Pure SDF rendering in compute shader.',
        image: 'imgs/volumetric.png',
        imageScale: 0.9,
        tags: ['Volume Rendering', 'Vulkan', 'C++', 'GLSL'],
        link: `${GITHUB}/vulkan-volumetric-renderer`,
      },
      {
        title: 'Hypernetwork for Hash-Grid Representations',
        description:
          'Developed architectures that can perform downstream tasks on hashgrid encoding representations (NGP).',
        image: 'imgs/ngp.png',
        tags: ['Deep Learning', '3D Computer Vision', 'Python', 'PyTorch'],
      },
      {
        title: 'Modifying VoteNet',
        description:
          'Integrating PointMixup, Minkowski Engine and DepthContrast Self-Supervised Pretraining into VoteNet.',
        image: 'imgs/votenet.png',
        tags: ['Deep Learning', '3D Computer Vision', 'Python', 'PyTorch'],
      },
      {
        title: 'XRLib Renderer',
        description:
          'Personal library aimed at accelerating the development of XR applications without the use of a traditional game engine.',
        image: 'imgs/xrlib.png',
        tags: ['Vulkan', 'OpenXR', 'C++', 'GLSL'],
        link: `${GITHUB}/XRLib_Renderer`,
      },
      {
        title: 'XR Screen Mirror',
        description:
          'A simple tool to mirror the desktop window to a VR headset. Built with XRLib_Renderer.',
        image: 'imgs/xr_screen_mirror.gif',
        imageScale: 0.7,
        tags: ['Vulkan', 'OpenXR', 'C++'],
        link: `${GITHUB}/XrScreenMirror`,
      },
      {
        title: '3D Reconstruction using Hull Curving',
        description:
          '3D Mesh reconstruction with RGB input and ArUco marker pose estimation. Written in C++ with OpenCV.',
        image: 'imgs/hullcurving.png',
        imageScale: 0.7,
        tags: ['Computer Vision', 'C++', 'OpenCV'],
      },
      {
        title: 'Nextcloud News Client',
        description: 'A very basic desktop Nextcloud News client for personal use.',
        image: 'imgs/news.png',
        tags: ['C++', 'Qt', 'REST'],
      },
      {
        title: 'Bachelor Thesis',
        description:
          'An Augmented Reality based interactive humanoid robot teleoperation digital twin system in medical care. A Unity project for HMD usage made with MRTK2.',
        image: 'imgs/bachelor_thesis.png',
        imageScale: 0.8,
        tags: ['HCI', 'Unity', 'C#'],
      },
      {
        title: 'Review AR',
        description:
          "Google's ARCore Hackathon project. An AR Android app overlaying business review information in the AR scene. Built with the latest Geospatial API from the ARFoundation Extension.",
        image: 'imgs/reviewAR.gif',
        tags: ['ARCore', 'Unity', 'C#', 'REST'],
        link: `${GITHUB}/ReviewAR`,
      },
    ],
  },
  {
    id: 'games',
    label: 'Game Dev',
    description: 'Projects related to game development, including game jams and prototypes.',
    projects: [
      {
        title: 'FlipcardVR',
        description: 'Memorize cards in VR, dodge lasers, climb around and have fun.',
        image: 'imgs/flipcardvr.png',
        imageScale: 0.7,
        tags: ['ShaderGraph', 'Game Jam', 'VR', 'Unity'],
      },
      {
        title: 'Museum Vandals',
        description:
          'Walk through a VR museum, learn about historical artwork and enhance your general knowledge. Be creative and express yourself with graffiti.',
        image: 'imgs/museum.png',
        tags: ['ShaderLab', '3D Interaction', 'VR', 'Unity'],
      },
      {
        title: 'AR-Alchemy',
        description:
          'An AR adaptation based on Little Alchemy. Players start with basic elements and try to reach the final goal by combining different elements. Put two markers with elements and one empty marker under the screen; the new element is generated on the empty marker if the combination exists.',
        image: 'imgs/ar-alchemy.png',
        tags: ['AR', 'Unity'],
        link: `${GITHUB}/AR-Alchemy`,
      },
      {
        title: 'Dynamic Cam Split',
        description:
          'Prototype for a dynamic vertical split-screen system for local multiplayer. Experiments in render targets.',
        image: 'imgs/demo.gif',
        tags: ['UE5', 'HLSL', 'Tools'],
        link: `${GITHUB}/DynamicCamSplit/tree/main`,
      },
      {
        title: 'Amplify',
        description:
          'Click the traffic lights to prevent traffic accidents! You have a limited amount of time to run the city. If the timer runs out, the game is over.',
        image: 'imgs/amplify.png',
        tags: ['Game Jam', 'UE5'],
      },
      {
        title: 'Override City',
        description: 'Game jam project, awarded Best Graphics.',
        image: 'imgs/override_city.png',
        tags: ['Game Jam', 'Unity'],
        link: 'https://github.com/lNoro/NonameNogame',
      },
    ],
  },
];

export default projectCategories;
