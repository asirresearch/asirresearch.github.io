// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "news",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "featured publications by ASIRers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "A growing collection of your cool projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-people",
              title: "people",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/people/";
              },
            },{id: "dropdown-annual",
              title: "annual",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/award/";
              },
            },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "awards-2025",
          title: '2025',
          description: "Awards and honors received in 2025.",
          section: "Awards",handler: () => {
              window.location.href = "/award/2025/";
            },},{id: "awards-2026",
          title: '2026',
          description: "Awards and honors received in 2026.",
          section: "Awards",handler: () => {
              window.location.href = "/award/2026/";
            },},{id: "books-tutorials-of-raicom-with-ros1",
          title: 'Tutorials of RAICOM with ROS1',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/Tutorials_RAICOM_ROS1/";
            },},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-this-is-the-first-anouncement-with-asir-official-website-sparkle-smile",
          title: 'This is the first anouncement with ASIR official Website! :sparkle:  :smile:',
          description: "",
          section: "News",},{id: "projects-3drm-active-view-planning-and-full-surface-3d-reconstruction",
          title: '3DRM — Active View Planning and Full-Surface 3D Reconstruction',
          description: "A tabletop robot arm plans camera views and reorients objects to reconstruct hidden surfaces.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3drm/";
            },},{id: "projects-aportrait-editable-3d-portraits",
          title: 'APORTRAIT — Editable 3D Portraits',
          description: "Turn a portrait capture into an editable 3D character for virtual studios.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aportrait/";
            },},{id: "projects-e3d-multimodal-3d-environmental-sensing",
          title: 'E3D — Multimodal 3D Environmental Sensing',
          description: "Survey urban spaces with a quadruped and handheld scanner, linking 3D maps with environmental data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/e3d/";
            },},{id: "projects-grasper-greenhouse-grape-harvesting-robot",
          title: 'GRASPER — Greenhouse Grape Harvesting Robot',
          description: "Coordinate mobile-base positioning and robotic grasping for greenhouse grape harvesting.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/grasper/";
            },},{id: "projects-ins2d-2d-visual-line-spacing-inspection",
          title: 'INS2D — 2D Visual Line-Spacing Inspection',
          description: "A C++, Qt and OpenCV module for repeatable image-based line-spacing inspection.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ins2d/";
            },},{id: "projects-insxd-linescanner-3d-line-laser-scanning",
          title: 'INSxD·LineScanner — 3D Line-Laser Scanning',
          description: "Reconstruct small-part profiles with calibrated laser triangulation and a rotating turntable.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ins3d-linescanner/";
            },},{id: "projects-roman-edu-modular-autonomous-mobile-robot",
          title: 'ROMAN-EDU — Modular Autonomous Mobile Robot',
          description: "A modular robot and simulation platform for hands-on robotics and automation education.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/roman-edu/";
            },},{id: "projects-smt-reel-picking-vision-guided-robotic-arm",
          title: 'SMT Reel Picking — Vision-guided Robotic Arm',
          description: "A wrist-camera-guided arm picks closely spaced SMT reels and stacks them flat.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/smt-reel-picking/";
            },},{id: "projects-therm3d-3d-thermal-inspection-of-power-equipment",
          title: 'Therm3D — 3D Thermal Inspection of Power Equipment',
          description: "Align visible, infrared and LiDAR data to inspect heat patterns on individual power assets.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/therm3d/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
