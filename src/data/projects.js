/**
 * Project entries from resume.
 *
 * featured: true = higher-importance projects (shown first)
 * media: path to an image or GIF in public/images/projects/
 */
export const projects = [
  // —— Higher importance ——
  {
    id: 'art-relighting',
    title: 'Mask Conditioned Inverse Rendering for Art Relighting',
    description:
      'CSC2529: mask-conditioned UNet diffusion for art intrinsics, SegFormer preprocessing, and FiLM modulation. Cleaner boundaries on artistic images.',
    date: 'CSC2529 · November 2025 - December 2025',
    media: '/images/projects/art-relighting.png',
    href: null,
    featured: true,
  },
  {
    id: 'dcsil',
    title: 'DCSIL: App for Real-Time Object Detection',
    description:
      'Flutter app for defect detection and repair cost estimation. YOLO fine-tuning and real-time client-side inference. Team of 5, DCSIL capstone.',
    date: 'September 2025 - December 2025',
    media: '/images/projects/dcsil.gif',
    href: null,
    featured: true,
  },
  {
    id: 'card-recognition',
    title: 'Card Recognition System — Siamese CNN',
    description:
      'Modular Siamese CNN for Pokémon card few-shot recognition in PyTorch. Unified training pipeline; interchangeable backbone cut code duplication ~70%.',
    date: 'June 2025 - December 2025',
    media: '/images/projects/card-recognition.png',
    href: null,
    featured: true,
  },
  {
    id: 'csc404',
    title: 'Game Design and Development, CSC404',
    description:
      'Team of 11: dimension-changing shooter in Unity. Item mechanics, upgrades, UI. Presented at Level Up Showcase 2025 to 100+ attendees.',
    date: 'January 2025 - April 2025',
    media: '/images/projects/csc404.gif',
    href: null,
    featured: true,
  },
  {
    id: 'ascension',
    title: 'Ascension (Extracurricular Game Design)',
    description:
      'Art lead for Ascension sci-fi fantasy setting. Godot vertical slice, concept art and in-game assets in Procreate and ZBrush.',
    date: '2020 - present',
    media: '/images/projects/ascension.png',
    href: null,
    featured: true,
  },
  // —— Lower importance ——
  {
    id: 'secure-auth-api',
    title: 'Secure Authorization System API',
    description:
      'RESTful API with Flask and Java client; 2-way RSA encryption, SQLite auth. Flask, Cryptography, JCA/JCE, REST.',
    date: 'May 2025 - present',
    media: '/images/projects/secure-auth-api.png',
    href: null,
    featured: false,
  },
  {
    id: 'ocr-underline',
    title: 'Adaptive Underline Detection in Text Images',
    description:
      'OCR pipeline for underlined text using Python, OpenCV, and pytesseract. Methods for contrast variation and fewer false positives.',
    date: 'May 2025 - present',
    media: '/images/projects/ocr-underline.png',
    href: null,
    featured: false,
  },
  {
    id: 'autoencoder-csc311',
    title: 'Predictive Learning Assessment — Autoencoder',
    description:
      'CSC311 project: PyTorch autoencoder to predict correctness on diagnostic questions; experimented with architecture changes for accuracy.',
    date: 'May 2023 - August 2023',
    media: '/images/projects/autoencoder-csc311.png',
    href: null,
    featured: false,
  },
  {
    id: 'timetable-planner',
    title: 'Timetable Planner',
    description:
      'CSC207: UofT course search and timetable builder. Java backend with Swing GUI for interactive scheduling.',
    date: 'May 2022 - August 2022',
    media: '/images/projects/timetable-planner.png',
    href: null,
    featured: false,
  },
  {
    id: 'amenity-accessibility',
    title: 'Amenity Accessibility Search — Mobile App',
    description:
      'CSC318: mobile app concept for nearby health and accessibility amenities. High-fidelity Figma prototype.',
    date: 'January 2022 - April 2022',
    media: '/images/projects/amenity-accessibility.png',
    href: null,
    featured: false,
  },
  {
    id: 'media-sentiment',
    title: 'Media Data Sentiment Analysis',
    description:
      'CSC110: NLTK sentiment analysis on media articles with an interactive PyGame UI.',
    date: 'September 2021 - December 2021',
    media: '/images/projects/media-sentiment.png',
    href: null,
    featured: false,
  },
  {
    id: 'artstyle-classification',
    title: 'Art Style Classification',
    description:
      'TensorFlow MobileNet CNN for art style classification (~99% test accuracy). Automated dataset collection, cleaning, and augmentation.',
    date: 'September 2020 - January 2021',
    media: '/images/projects/artstyle-classification.png',
    href: null,
    featured: false,
  },
  {
    id: 'procrast-action',
    title: 'Procrasti-Action Mobile App',
    description:
      'Digital Creations Club: app for student procrastination with user research and surveys. Finalist, Vancouver District Science Fair 2020.',
    date: '2019 - 2020',
    media: '/images/projects/procrast-action.png',
    href: null,
    featured: false,
  },
  {
    id: 'zerowaste',
    title: 'ZeroWaste Mobile App',
    description:
      'MIT App Inventor app for waste classification; image-based UI and minigame for kids. 1st worldwide, Technovation 2017 Environmental Junior.',
    date: '2017 - 2018',
    media: '/images/projects/zerowaste.png',
    href: null,
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
