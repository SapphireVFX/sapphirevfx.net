const SITE_DATA = {
  links: {
    patreon: "https://www.patreon.com/SapphireVFX",
    youtube: "https://www.youtube.com/@sapphirevfx",
    cgcircuit: "https://www.cgcircuit.com/search?q=Andrii+Zamorskyi&tab=tutorials", // Встав сюди прямий лінк на свій профіль CGCircuit
    heroVideoId: "gzVTsHXVCm8"
  },

  // Список туторіалів для каруселі на головній та сторінки Tutorials
  tutorials: [
    {
      id: "pyro_in_depth",
      title: "Houdini Explosions: In-Depth Pyro Simulations Techniques",
      software: "Houdini • Pyro",
      level: "From Beginner to Advanced",
      duration: "19h 29m",
      price: "$85",
      platform: "CGCircuit & Direct",
      buyLink: "https://www.cgcircuit.com/products/houdini-explosions-in-depth-pyro-simulations-techniques?ref=eabf60bc45",
      buyText: "GET ON CGCIRCUIT",
      //extraButtons: [
      //  {
      //    label: "UNLOCK ON PATREON",
      //    url: "https://www.patreon.com/SapphireVFX"
      //  }
      //],
      poster: "images/pyro-in-depth.webp",
      videoPreview: "https://youtube.com/embed/zHZP3nSw69U",
      shortDesc: "This comprehensive Houdini tutorial will cover everything you need to know about Pyro, from basic to advanced explosion simulations, helping you understand all its components.",
      fullDesc: `
        <p style="margin-bottom:16px;">This comprehensive Houdini tutorial will cover everything you need to know about Pyro, from basic to advanced explosion simulations, helping you understand all its components.</p>
        <p style="margin-bottom:16px;">Starting with the equation used to create simulations, and culminating in the use of complex solvers, all of this will help you gain a deep understanding of not only <strong>WHAT</strong> these parameters do, but also <strong>HOW</strong> they work. Exploring explosion simulations is the best way to grasp the essence of all processes. So, we will craft various types of explosions and master the use of all solvers in Pyro.</p>
        <p style="margin-bottom:16px;"><strong>This course is divided into four main parts:</strong></p>
        <p style="margin-bottom:16px;"><strong>Theoretical.</strong> We will consider the Navier-Stokes equation, according to which the simulation is calculated. We will also develop our own solver to gain a comprehensive understanding of the processes involved.</p>
        <p style="margin-bottom:16px;"><strong>Simulating a Ground Explosion.</strong> Leveraging the knowledge from the first section, we will simulate a ground explosion using the smoke solver. This section includes learning to work with divergence and vorticles.</p>
        <p style="margin-bottom:16px;"><strong>Simulating a Bomb Explosion.</strong> A larger explosion with a combination of several elements and a custom source. In this example, we will learn to work with temperature and see what role it plays.</p>
        <p style="margin-bottom:16px;"><strong>Fuel Explosion Simulation.</strong> This type of explosion requires the pyro solver. We will combine a relatively new tool with previously learned techniques to create cool simulations.</p>
        <p style="margin-bottom:16px;">This lesson will be useful both for people who already work in Houdini, and for those who are just starting to understand Pyro. All information is presented in detail using theoretical and practical examples. In addition to creating simulations, we covered working with cache and final result visualization in Mantra.</p>
        
      `,
      chapters: [
        {
          number: "01",
          title: "Solver theory",
          meta: "8 videos · 3h 4m",
          lessons: [
            "1.1. intro 13:37",
            "1.2. the equations of fluids 21:09",
            "1.3. simulation 11:16",
            "1.4. volumes 42:52",
            "1.5. custom solver 22:02",
            "1.6. advection 14:26",
            "1.7. collision 25:51",
            "1.8. smoke solver 33:45"
          ]
        },
        {
          number: "02",
          title: "Ground explosion",
          meta: "20 videos · 6h 51m",
          lessons: [
            "02.01. use pyro burst source 22:04",
            "02.02. pop source 34:11",
            "02.03. jitter points 5:06",
            "02.04. noise setup 20:02",
            "02.05. velocity source 13:36",
            "02.06. rasterize attributes 7:21",
            "02.07. dop network 15:43",
            "02.08. divergence 36:05",
            "02.09. repeating simulation 15:09",
            "02.10. small fix 5:30",
            "02.11. turbulence 24:51",
            "02.12. disturbance 23:42",
            "02.13. vortexconfinement 13:41",
            "02.14. color mask 28:24",
            "02.15. render setup 22:31",
            "02.16. vorticles 32:42",
            "02.17. add spikes 10:25",
            "02.18. shockwave 22:01",
            "02.19. dust and debris 36:50",
            "02.20. use blur mask 21:54"
          ]
        },
        {
          number: "03",
          title: "Big explosion",
          meta: "16 videos · 6h 31m",
          lessons: [
            "03.01. explosion source 31:58",
            "03.02. dop setup 33:33",
            "03.03. microsolvers 27:17",
            "03.04. extra source 26:47",
            "03.05. tweaking source 11:34",
            "03.06. add color mask 24:43",
            "03.07. additional simulation 15:29",
            "03.08. render core simulation 30:44",
            "03.09. render dust simulation 32:04",
            "03.10. shockwave simulation 25:08",
            "03.11. shockwave improvement 11:56",
            "03.12. shockwave render 11:56",
            "03.13. final fixes 9:55",
            "03.14. debris simulation 51:52",
            "03.15. noise from rest 22:21",
            "03.16. smoke solver sparse 24:12"
          ]
        },
        {
          number: "04",
          title: "Fuel explosion",
          meta: "8 videos · 3h 00m",
          lessons: [
            "04.01. legacy pyro solver 30:25",
            "04.02. sparse pyro solver 25:42",
            "04.03. sop pyro solver 17:09",
            "04.04. fuel explosion 38:12",
            "04.05. fuel explosion variations 17:04",
            "04.06. multiple explosions 12:26",
            "04.07. multiple wedge explosions 31:13",
            "04.08. final renders 8:39"
          ]
        }
      ],
    },
    {
      id: "water_explosion",
      title: "Water Explosion in Houdini",
      software: "Houdini 21 • FLIP",
      level: "All Levels",
      duration: "14h 47m",
      price: "$74.99",
      platform: "CGCircuit & Direct",
      buyLink: "https://www.cgcircuit.com/products/water-explosion-in-houdini?ref=d8055f5646",
      buyText: "GET ON CGCIRCUIT",
      poster: "images/water_explosion.webp",
      videoPreview: "https://www.youtube.com/embed/-2HLEvKeLH4",
      shortDesc: "Houdini, Explosion, Water, FLIP, simulation",
      fullDesc: `
        <p style="margin-bottom:16px;">Embark on an in-depth journey through the immersive world of large-scale water explosions with this comprehensive tutorial series, crafted specifically for those with the passion to explore Houdini. In this step-by-step guide, you'll delve into various aspects of creating both small and large-scale explosions, each varying in type and complexity.</p>
        <p style="margin-bottom:16px;"><strong>Key Takeaways:</strong></p>
        <p style="margin-bottom:16px;"><strong>Particle and Volumetric Simulations Mastery:</strong> Learn to combine particle simulation and volume simulation seamlessly, heightening your skills in crafting realistic water explosions.</p>
        <p style="margin-bottom:16px;"><strong>In-Depth Understanding of FLIP Simulations:</strong> Deepen your expertise in FLIP simulation techniques, crucial for crafting high-quality explosion effects seen in game cinematics and movies.</p>
        <p style="margin-bottom:16px;"><strong>Caching Practices:</strong> Discover how to save and utilize caches effectively, providing an optimized workflow that's crucial in handling complex explosions.</p>
        <p style="margin-bottom:16px;"><strong>Basic workflow with Nuke:</strong> Split and assemble the explosion elements using Nuke, mastering the art of compositing. While Nuke is utilized here, you'll find the techniques applicable to any software you are familiar with.</p>
        <p style="margin-bottom:16px;"><strong>Mantra Rendering Skills:</strong> Explore rendering layers (AOVs) using Mantra, catering to different needs and nuances of the simulation.</p>
        <p style="margin-bottom:16px;"><strong>3-Part Detailed Learning Modules:</strong></p>
        <p style="margin-bottom:16px;"><strong>Part 1:</strong> Delve into the basic explosion setup, with a focus on source creation, one of the most vital components in explosion simulation. Learn the intricacies of setting up FLIP and PYRO simulations and final render.</p>
        <p style="margin-bottom:16px;"><strong>Part 2:</strong> Reproduce a large-scale nuclear explosion using an optimized setup from the first blast to save resources (using TOP).</p>
        <p style="margin-bottom:16px;"><strong>Part 3:</strong> Explore different types of explosions with minor modifications to your existing setup.</p>
        <p style="margin-bottom:16px;">This lesson is designed for students with certain pre-existing skills in Houdini, offering a tailored learning experience for those eager to explore particle simulation, volume simulation, Pyro, Mantra, and Nuke techniques in more depth. Whether you're looking to build a nuclear explosion for a blockbuster film or refine your understanding of large-scale explosion dynamics, this tutorial series equips you with the knowledge and tools needed.</p>
      `,
      chapters: [
        {
          number: "01",
          title: "Base water explosion",
          meta: "12 videos · 8h 10m",
          lessons: [
            "01.01. Creating source 29:17",
            "01.02. Flip simulation 43:49",
            "01.03. Watersurface 28:33",
            "01.04. Flip tweaking 28:04",
            "01.05. Secondary elements 49:15",
            "01.06. Render splashes 33:24",
            "01.07. Bottom explosion simulation 55:15",
            "01.08. Bottom explosion render 23:06",
            "01.09. Create water mist 37:35",
            "01.10. Render setup 58:35",
            "01.11. Finalizing part 1 61:52",
            "01.12. Finalizing part 2 41:36"
          ]
        },
        {
          number: "02",
          title: "Nuclear water explosion",
          meta: "8 videos · 5h 30m",
          lessons: [
            "02.01. Source for nuke 69:50",
            "02.02. Nuke flip 34:33",
            "02.03. Clusters setup 38:47",
            "02.04. Bottom splash source 47:04",
            "02.05. Bottom flip splash 33:50",
            "02.06. Bottom splash render 28:14",
            "02.07. Volume mist 48:55",
            "02.08. Render elements 29:29"
          ]
        },
        {
          number: "03",
          title: "Different explosions setup",
          meta: "3 videos · 1h 6m",
          lessons: [
            "03.01. Additional explosion setup 26:55",
            "03.02. Combining elements 8:52",
            "03.03. Merge explosions 31:04"
          ]
        },
        
      ],
    },
    {
      id: "ship_splash_foam",
      title: "Ship splash and foam",
      software: "Houdini • FLIP",
      level: "Intermediate",
      duration: "22h 38m",
      price: "$85",
      platform: "CGCircuit & Direct",
      buyLink: "https://www.cgcircuit.com/products/ship-splash-and-foam?ref=54e8797bb7",
      buyText: "GET ON CGCIRCUIT",
      poster: "images/ship_splash_foam.webp",
      videoPreview: "https://www.youtube.com/embed/xo8odfiJHSA",
      shortDesc: "Houdini, FLIP simulation, splash, foam, ocean",
      fullDesc: `
        <p style="margin-bottom:16px;">In this series of tutorials, we will look at creating splashes and foam from a floating ship. Simulation, on the one hand, is rather banal. But it has a number of features. Much depends on the type of ship, the height of the waves, or simply on the director's vision - "I want a lot of foam and spray flying in all directions." Even in the same film, in neighboring scenes, you can see that the foam is different in its appearance - it all depends on the angle and distance of the camera, the composition of the picture. That is why it is important to know not only the process of creating foam, but also to control it as we / client need.</p>
        <p style="margin-bottom:16px;">In addition, flip simulation itself is quite a resource-intensive process, especially if we are talking about a large distance of movement. Therefore, optimization will also be a significant part of these videos.</p>
        <p style="margin-bottom:16px;">And, of course, we will not bypass the new features of Houdini version 19.5 - new possibilities for creating and configuring a container, collisions, camera optimization, upresing already finished simulation, Kelvin wakes and much more will be studied in these lessons.</p>
      `,
      chapters: [
        {
          number: "01",
          title: "Basic simulation",
          meta: "13 videos · 12h 12m",
          lessons: [
            "1.01. start information 29:00",
            "1.02. scene setup 58:27",
            "1.03. velocity control 26:29",
            "1.04. nose splash 94:01",
            "1.05. engine source 88:17",
            "1.06. adding waves 31:36",
            "1.07. creating mesh 83:01",
            "1.08. whitewater 82:51",
            "1.09. flip mesh render 46:12",
            "1.09.01 displacement mask 35:18",
            "1.10. whitewater volume render 75:13",
            "1.11. whitewter particle render 51:45",
            "1.12. render tweaking 29:56"
          ]
        },
        {
          number: "02",
          title: "Long distance foam",
          meta: "4 videos · 3h 12m",
          lessons: [
            "2.01. long distance foam 76:14",
            "2.02. foam asset 49:03",
            "2.03. render setup 40:55",
            "2.04. kelvin wake 26:43"
          ]
        },
        {
          number: "03",
          title: "Upresing simulation",
          meta: "2 videos · 1h 30m",
          lessons: [
            "3.01. new houdini 19 setup 41:43",
            "3.02. upres simulation 48:50"
          ]
        },
        {
          number: "04",
          title: "Big wave setup",
          meta: "9 videos · 5h 9m",
          lessons: [
            "4.01. big wave setup 56:25",
            "4.02. mesh render 27:14",
            "4.03. foam setup 36:03",
            "4.04. flip splash source 49:54",
            "4.05. flip splash setup 23:18",
            "4.06. flip splash swirl 32:59",
            "4.07. splash particles fade 42:41",
            "4.08. mist 29:01",
            "4.09. final render 12:00"
          ]
        },
        {
          number: "05",
          title: "Compositing",
          meta: "1 video · 31m",
          lessons: [
            "5.01. compositing examples 33:31"
          ]
        }
      ],
    },
    {
      id: "tornado_fx",
      title: "Tornado FX in Houdini",
      software: "Hudini • POP & Pyro",
      level: "Everybody",
      duration: "8h 5m",
      price: "$75",
      platform: "CGCircuit & Direct",
      buyLink: "https://www.cgcircuit.com/products/tornado-fx-in-houdini?ref=1f630e978f",
      buyText: "GET ON CGCIRCUIT",
      poster: "images/tornado_fx.webp",
      videoPreview: "https://www.youtube.com/embed/xEfuzxDWwjA",
      shortDesc: "Tornado, fx, houdini, lessons, pyro",
      fullDesc: `
        <p style="margin-bottom:16px;">In these lessons, we will create several different types of tornadoes. From small dust to huge deadly ones. And at the and, play with the fire. We will learn how to use manually created forces.  For simulating particles and in the pyro system. Using cache, applying materials, and compositing examples. All this and much more, you will learn by watching these videos.</p>
      `,
      chapters: [
        {
          number: "01",
          title: "Dust tornado",
          meta: "13 videos · 4h 38m",
          lessons: [
            "1. creating curve 13:16",
            "2. pop network 21:37",
            "3. add forces 16:46",
            "4. adjust forces 21:33",
            "5. save particles 17:23",
            "6. pyro source 8:06",
            "7. pyro simulation 23:18",
            "8. render 17:43",
            "9. adding noise 33:09",
            "10. extra layers 27:12",
            "11. bottom vortex 43:16",
            "12. create debris 27:16",
            "13. compositing 7:46"
          ]
        },
        {
          number: "02",
          title: "Wide tornado",
          meta: "5 videos · 1h 17m",
          lessons: [
            "14. wide tornado 31:32",
            "15. shape improvement 12:31",
            "16. wide render 11:14",
            "17. wide bottom vortex 14:22",
            "18. render 7:58"
          ]
        },
        {
          number: "03",
          title: "Fire tornado",
          meta: "8 videos · 2h 9m",
          lessons: [
            "19. fire vortex source 10:18",
            "20. fire vortex forces 19:16",
            "21. flame simulation 21:44",
            "22. add smoke 7:51",
            "23. render setup 13:56",
            "24. bottom fire vortex 24:12",
            "25. sparks 20:35",
            "26. fire compositing 12:04"
          ]
        }
      ],
    },
    {
      id: "pyro_cluster_smoke",
      title: "Pyro: cluster smoke",
      software: "Houdini • Pyro",
      level: "Beginner - Int",
      duration: "4h 54m",
      price: "$60",
      platform: "CGCircuit & Direct",
      buyLink: "https://www.cgcircuit.com/products/houdini-fx-series-pyro-cluster-smoke?ref=f28e593208",
      buyText: "GET ON CGCIRCUIT",
      poster: "images/pyro_cluster_smoke.webp",
      videoPreview: "https://d22wthqov94rz.cloudfront.net/5251-intro_01.mov",
      shortDesc: "Houdini, pyro, smoke, clusters, top network",
      fullDesc: `
        <p style="margin-bottom:16px;"> In this lesson I will cover some methods creating large scale simulations in Pyro. Inspired by “Midway”, I decided to create a scene with a destroyed ship and with a lot of smoke around. The main problem was that large-scale simulation requires a large amount of resources. Therefore, I decided to use the TOP network and clusters, which allowed us to split the simulation into parts and simulate one after another. Also, the new sparse system made it possible to add additional elements very easy. Ship model not included, you can find it on sketchfab, it's free.</p>
      `,
      chapters: [
        {
          number: "01",
          title: "Dust tornado",
          meta: "13 videos · 4h 38m",
          lessons: [
            "01. Start scene 4:37",
            "02. Creating source 19:34",
            "03. Simulation setup 22:18",
            "04. Top network for main sim 37:49",
            "05. Cache correction 8:51",
            "06. Main smoke render 20:11",
            "07. Create water surface 35:49",
            "08. Ship render 13:07",
            "09. Compositing elements 29:53",
            "10. Create additional smoke 31:19",
            "11. Ship parts 41:53",
            "12. Upper smoke 11:33",
            "13. Final comp 17:16"
          ]
        }
      ]
    },
    {
      id: "city_flooding",
      title: "City flooding. Houdini.",
      software: "Houdini • FLIP",
      level: "Beginner - Int",
      duration: "4h 7m",
      price: "$75",
      platform: "CGCircuit & Direct",
      buyLink: "https://www.cgcircuit.com/products/city-flooding-houdini?ref=5fbb6680ff",
      buyText: "GET ON CGCIRCUIT",
      poster: "images/city_flooding.webp",
      videoPreview: "https://d22wthqov94rz.cloudfront.net/5032-intro.mp4",
      shortDesc: "Houdini VFX, Liquid simulations",
      fullDesc: `
        <p style="margin-bottom:16px;"> In this lesson we will learn the fluid simulation in Houdini, using, as an example, the city flooding scene. Go throw the all stages of creating a simulation, starting with the source, ending with rendering and compositing. Make a FLIP simulation, white water tool for splashes and mantra as render engine. As an example, used export to 3Ds max for rendering in V-Ray and Krakatoa.</p>
      `,
      modules: [
        "1. flip source 12:25",
        "2. water simulation 57:09",
        "3. whitewater 53:26",
        "4. render 42:04",
        "5. additional splashes 25:28",
        "6. export to 3ds max 26:07",
        "7. compositing 31:15"
      ]
    }
  ],
trainings: [
  {
    id: "ship-destruction-houdini",
    title: "Houdini training: Ship destruction.",
    platform: "Patreon",
    software: "Houdini • Pyro • RBD",
    duration: "6 weeks training",
    level: "Intermediate / Advanced",
    price: "Patreon subscription",
    poster: "https://img.youtube.com/vi/gzVTsHXVCm8/hqdefault.jpg",
    videoPreview: "https://www.youtube.com/embed/gzVTsHXVCm8",
    buyLink: "https://www.patreon.com/SapphireVFX",
    buyText: "GET ACCESS ON PATREON",
    shortDesc: "Build a complete hero destruction sequence step-by-step.",
    fullDesc: `
      <p>In this 6-week training, we build a single large-scale hero sequence from the ground up, combining destruction, Pyro explosions, secondary elements, and fluid simulations in Houdini.</p>
      <p>Designed for artists who already know Houdini fundamentals, the course breaks down the full production workflow—from asset preparation and constraint setups to simulation optimization, custom shaders, and multi-pass rendering.</p>
      <p>You will work through RBD fracturing, guided destruction, Sparse Pyro fire and smoke, secondary debris and sparks, and FLIP water interactions with whitewater, learning how to structure fast, clean setups for real production deadlines.</p>
    
      <h4 style="color:var(--accent-orange); margin:20px 0 10px; font-size:16px; text-transform:uppercase;">In this training you will learn:</h4>
      <ul style="list-style:disc; padding-left:20px; display:flex; flex-direction:column; gap:6px; color:var(--text-secondary);">
        <li>Prepare geometry for destruction</li>
        <li>Fracture assets for different types of destruction</li>
        <li>Build and manage RBD constraint networks</li>
        <li>Control RBD simulations and structural deformation</li>
        <li>Package and customize reusable assets</li>
        <li>Simulate explosions, fire, smoke, and sparks</li>
        <li>Create custom shaders for volumes, surfaces, and whitewater</li>
        <li>Integrate water surfaces and FLIP simulations</li>
        <li>Set up lookdev, lighting, and AOV passes</li>
      </ul>
    `,
    chapters: [
  {
    number: "01",
    title: "Week 1: Project Preparation",
    meta: "6 lessons",
    lessons: [
      "01. Importing and inspecting the hero model",
      "02. Creating primitive and selection groups",
      "03. Setting up base animation and timings",
      "04. Planning explosion timing and beats",
      "05. Preparing geometry for fracturing",
      "06. Setting up the initial water surface geometry"
    ]
  },
  {
    number: "02",
    title: "Week 2: Creating Fragments & Constraints",
    meta: "7 lessons",
    lessons: [
      "01. Group distribution and masking",
      "02. Clustering pieces for controlled breakage",
      "03. Fracture patterns and break styles",
      "04. Working with RBD Material Fracture",
      "05. Adding edge and surface detail",
      "06. Secondary fracturing pass",
      "07. Constraint network setup"
    ]
  },
  {
    number: "03",
    title: "Week 3: Destruction Dynamics",
    meta: "5 lessons",
    lessons: [
      "01. Optimizing destruction geometry for simulation",
      "02. Using guide geometry and forces",
      "03. Tuning the RBD simulation",
      "04. Metal bending and structural deformation",
      "05. Cache optimization and disk management"
    ]
  },
  {
    number: "04",
    title: "Week 4: Explosion & Sparse Pyro",
    meta: "5 lessons",
    lessons: [
      "01. Tuning the Pyro emission source",
      "02. Simulating with Sparse Pyro",
      "03. Shaping velocity and temperature fields",
      "04. Caching volume sequences",
      "05. Building the Pyro fire and smoke shader"
    ]
  },
  {
    number: "05",
    title: "Week 5: Secondary Elements",
    meta: "4 lessons",
    lessons: [
      "01. Emitting fire and smoke from flying debris",
      "02. Generating secondary debris fragments",
      "03. Simulating sparks and embers",
      "04. Optimizing secondary sims and caches"
    ]
  },
  {
    number: "06",
    title: "Week 6: FLIP Water Surface & Lookdev",
    meta: "5 lessons",
    lessons: [
      "01. Setting up collision geometry for water interaction",
      "02. Creating the shockwave / blast wave interaction",
      "03. Simulating splashes and foam",
      "04. Shading whitewater and spray",
      "05. Final lookdev polish and revisions"
    ]
  }
]
  }
],
  // Відгуки студентів (заміниш на свої реальні з CGCircuit / Udemy / Patreon)
  feedback: [
    {
      quote: "Really good course! As mentioned below, lots of tips and tricks. Also great understandable technical explanation.",
      name: "Emre Nevonen",
      course: "Ship Splash and Foam"
    },
    {
      quote: "Amazing course! Author really well explaining what he is doing on each step of the course. There are a few moments when the teacher does not explain a given thing from totally basics, but considering that this is an advanced course, it is really understandable and so well guided that even a person who has run the SideFX Houdini for the first time (and I'm that person ;) is able not only to follow the course but also understand how it works and make own animation right after finishing learning. ",
      name: "Marek Galczewski",
      course: "Ship Splash and Foam"
    },
    {
      quote: "Great course! Tons of little tricks and tips! Its great to follow, explaining everything in a good english! Thanks",
      name: "Tom Freitag",
      course: "Ship Splash and Foam"
    },
    {
      quote: "Phenomenal Tutorial! Thank you sir! I've learned a lot,",
      name: "anonymous (Verified)",
      course: "Tornado FX in Houdini"
    },
    {
      quote: "Can you update the course contents to above Houdini 18.0 version? I'd like to purchase but I'm learning the new RBD workflow",
      name: "Taek Oh",
      course: "Houdini building destruction"
    },
    {
      quote: "Very well taught course--worth every penny!!!!",
      name: "Maxim Ostromogilsky",
      course: "Houdini building destruction"
    },
    {
      quote: "Awesome teacher and awesome course. thank you a lot for this amazing course. For people who are reading this review If you wanna know the proper workflow which you won't find anywhere else for creating stunning destruction scene with all the elements and effects combined togther this course is for you. I spend almost two weeks studying it while learning vex at the same time. U need to learn vex there is no doubt about it and the more you learn the more it gets easier to understand and use. ",
      name: "Mohamad Shammaa",
      course: "Houdini building destruction"
    },
    {
      quote: "AMAZING COURSE SO FAR!",
      name: "Emiliano Gonzalez",
      course: "Houdini building destruction"
    }
  ],

  // Статистика під відгуками
  stats: [
    { number: "13,900+", label: "YOUTUBE SUBSCRIBERS", sub: "GLOBAL VFX COMMUNITY" },
    { number: "250+", label: "VIDEO BREAKDOWNS", sub: "HOUDINI & NUKE" },
    { number: "10+ YRS", label: "PRODUCTION EXPERIENCE", sub: "FILM & COMMERCIAL VFX" },
    { number: "100%", label: "PROJECT FILES", sub: "CLEAN .HIP & NUKE SCRIPTS" }
  ],

  // Питання та відповіді (FAQs)
  faqs: [
    {
      question: "How do I get access to the tutorials and project files?",
      answer: "Most ongoing tutorials, exclusive breakdowns, and downloadable .HIP / Nuke project files are available immediately upon joining our Patreon community. Standalone flagship courses can also be purchased directly with instant access links sent to your email."
    },
    {
      question: "Which software versions are used in the lessons?",
      answer: "Lessons are recorded in modern versions of SideFX Houdini (20.5 / 21+) and Foundry Nuke using industry-standard ACEScg color pipelines. All setups are built cleanly without reliance on obscure third-party plugins."
    },
    {
      question: "Are the lessons suitable for beginners in Houdini?",
      answer: "Yes. While we cover advanced feature-film destruction and Pyro simulations, every setup is explained step-by-step from scratch—starting with core SOP workflows before moving into solvers and VEX."
    },
    {
      question: "What hardware specs do you recommend for these simulations?",
      answer: "A workstation with at least 32 GB to 64 GB of RAM, a multi-core CPU, and a modern GPU (for Karma XPU and viewport performance) is recommended. We also teach optimization and caching techniques so you can simulate efficiently on mid-range machines."
    },
    {
      question: "Can I use the project files and setups in my personal showreel?",
      answer: "Absolutely. You are encouraged to customize the setups, tweak shaders, and render your own variations to showcase in your personal FX/Compositing portfolio and demo reel."
    }
  ]
};
