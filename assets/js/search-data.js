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
  },{id: "nav-publications",
          title: "publications",
          description: "* denotes co-first authorship. For a full list, see my Google Scholar.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "dropdown-repositories",
              title: "repositories",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "";
              },
            },{id: "dropdown-all-news",
              title: "all news",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "";
              },
            },{id: "news-gave-a-talk-at-the-medai-group-exchange-sessions-at-stanford-a-video-is-available-on-their-channel",
          title: 'Gave a talk at the MedAI Group Exchange Sessions at Stanford! A video...',
          description: "",
          section: "News",},{id: "news-gave-a-talk-as-part-of-the-hyperbolic-representation-learning-for-computer-vision-tutorial-at-eccv-2022-videos-of-the-talks-can-be-found-here",
          title: 'Gave a talk as part of the Hyperbolic Representation Learning for Computer Vision...',
          description: "",
          section: "News",},{id: "news-presented-our-work-generalizable-neural-fields-as-partially-observed-neural-processes-at-iccv-2023",
          title: 'Presented our work Generalizable Neural Fields as Partially Observed Neural Processes at ICCV...',
          description: "",
          section: "News",},{id: "news-our-survey-hyperbolic-deep-learning-in-computer-vision-a-survey-is-accepted-to-ijcv-2024-big-thanks-to-my-coauthors-and-pascal-for-organizing",
          title: 'Our survey Hyperbolic Deep Learning in Computer Vision: A Survey is accepted to...',
          description: "",
          section: "News",},{id: "news-our-paper-foundation-models-secretly-understand-neural-network-weights-is-accepted-to-iclr-2025",
          title: 'Our paper Foundation Models Secretly Understand Neural Network Weights is accepted to ICLR...',
          description: "",
          section: "News",},{id: "news-biomedica-is-accepted-to-cvpr-2025-congrats-to-first-authors-ale-min-woo-and-james",
          title: 'BIOMEDICA is accepted to CVPR 2025! Congrats to first authors Ale, Min Woo,...',
          description: "",
          section: "News",},{id: "news-i-am-now-a-postdoc-at-princeton-university",
          title: 'I am now a postdoc at Princeton University!',
          description: "",
          section: "News",},{id: "news-cryohype-and-cryonoo-have-been-accepted-to-mlsb-and-moml-with-cryonoo-being-an-oral-at-mlsb",
          title: 'CryoHype and CryoNOO have been accepted to MLSB and MoML, with CryoNOO being...',
          description: "",
          section: "News",},{id: "news-gave-a-contributed-talk-on-cryonoo-with-coauthor-minkyu-at-mlsb",
          title: 'Gave a contributed talk on CryoNOO with coauthor Minkyu at MLSB!',
          description: "",
          section: "News",},{id: "news-cryohype-is-accepted-at-cvpr-2026-see-you-in-denver",
          title: 'CryoHype is accepted at CVPR 2026! See you in Denver :)',
          description: "",
          section: "News",},{id: "news-cryonoo-our-self-distillation-approach-for-heterogeneous-cryo-em-reconstruction-is-accepted-to-iclr-2027-see-you-in-sf",
          title: 'CryoNOO, our self-distillation approach for heterogeneous cryo-EM reconstruction, is accepted to ICLR 2027!...',
          description: "",
          section: "News",},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/its-gucci", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/gujeffrey", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=a-jvKAQAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/jeffhygu", "_blank");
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
