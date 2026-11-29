export const navigationLinks = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export const profile = {
  name: 'Luch Tithvichea',
  firstName: 'Tithvichea',
  role: 'Full stack developer',
  location: 'Phnom Penh, Cambodia',
  email: 'luchvichea43@gmail.com',
  headline: 'I build full-stack web apps and Telegram Mini Apps, from Figma to working code.',
  summary:
    'Software Engineering student at CADT with frontend development experience at CamCyber. I build full-stack web apps with Angular, React, and Node.js, from responsive interfaces to REST APIs and databases.',
  availability: 'Open to full-stack developer roles, internships, and freelance projects.',
  cvHref: '/Luch_Tithvichea-CV.pdf',
  githubHref: 'https://github.com/Vichea-collab',
}

export const workingPrinciples = [
  'Interfaces that stay clear on both desktop and mobile.',
  'Code and content kept separate so products are easy to update.',
  'Features scoped to what users need, built to work reliably.',
]

export const contactItems = [
  {
    label: 'Email',
    value: 'luchvichea43@gmail.com',
    href: 'mailto:luchvichea43@gmail.com',
  },
  {
    label: 'Telegram',
    value: '@Tithvichea',
    href: 'https://t.me/Tithvichea',
    external: true,
  },
  {
    label: 'Phone',
    value: '+855 99 50 57 52',
    href: 'tel:+85599505752',
  },
  {
    label: 'GitHub',
    value: 'Vichea-collab',
    href: 'https://github.com/Vichea-collab',
    external: true,
  },
]

export const projectKinds = ['All', 'Web', 'Mobile', 'Game', 'Java']

export const projects = [
  {
    date: 'Nov 2026',
    title: 'Cambo Keyboard Supply',
    subtitle: 'Full-stack e-commerce store for mechanical keyboards and accessories',
    kind: 'Web',
    tools: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    siteUrl: 'https://cambokbsupply.luchtithvichea.com',
    repoUrl: 'https://github.com/Vichea-collab/CamboKB',
    details: [
      'Built a mobile-first storefront and an admin dashboard for managing products, orders, promotions, and sales reports.',
      'Integrated passwordless Telegram sign-in, order notifications, and KHQR payments through Bakong.',
      'Separated the storefront, API, image processing, reporting, and notifications into five services, deployed with Docker on DigitalOcean behind Cloudflare.',
    ],
  },
  {
    date: 'Nov 2026',
    title: 'Klean Nham',
    subtitle: 'Khmer–English food search RAG chatbot',
    kind: 'Web',
    tools: ['React', 'TypeScript', 'FastAPI', 'ChromaDB', 'Telegram', 'Team project'],
    repoUrl: 'https://github.com/Vichea-collab/food-search',
    details: [
      'Team project: a chatbot that finds places and dishes in Phnom Penh from Khmer or English questions, and answers only from the retrieved results (RAG).',
      'Hybrid search with BM25 and multilingual embeddings, with Gemini or a local Ollama model writing the answers.',
      'React and TypeScript frontend with a FastAPI backend, delivered as a website, a Telegram Mini App, and a Telegram bot.',
      'Dish-photo recognition, 130 automated tests, and Docker deployment.',
    ],
  },
  {
    date: 'Aug 2026 – Oct 2026',
    title: 'PMS',
    subtitle: 'Project management system at CamCyber',
    kind: 'Web',
    tools: ['Angular 18', 'Angular Material', 'Tailwind CSS', 'Transloco', 'Telegram Mini App'],
    details: [
      'Developed the Telegram Mini App version with mobile layouts, bottom navigation, and keyboard-aware sheets.',
      'Built dark mode across pages, dialogs, and mobile popups.',
      'Added English and Khmer language switching with Transloco.',
      'Worked on a multi-role web app (member, org admin, super admin) in a team codebase.',
    ],
  },
  {
    date: 'Apr 2026 – Jul 2026',
    title: 'TMS',
    subtitle: 'Training management system at CamCyber',
    kind: 'Web',
    tools: ['Angular 18', 'TypeScript', 'Tailwind CSS', 'RxJS', 'REST API', 'Figma'],
    details: [
      'Built the Admin Training and Trainee modules as a frontend developer intern.',
      'Developed pages for courses, programs, trainees, and reports, plus the Research, Project, and Startup modules.',
      'Integrated RESTful APIs and built reusable, responsive components that match the Figma designs.',
    ],
  },
  {
    date: 'Dec 2025 – Jan 2026',
    title: 'FlipMatch',
    subtitle: 'Memory game mobile app',
    kind: 'Mobile',
    tools: ['Mobile', 'Offline', 'Game logic'],
    repoUrl: 'https://github.com/Vichea-collab/FlipMatch_Memory_Game',
    details: [
      'Developed an offline mobile game with interactive UI.',
      'Implemented score tracking, gameplay logic, and interaction flow.',
    ],
  },
  {
    date: 'Nov 2025 – Dec 2025',
    title: 'Midnight Survival',
    subtitle: '3D survival game',
    kind: 'Game',
    tools: ['Unity', '3D'],
    repoUrl: 'https://github.com/Vichea-collab/Midnight_Survival',
    details: [
      'Built a 3D survival game using Unity.',
      'Implemented player controls, environment interaction, and core mechanics.',
      'Worked directly with 3D assets and gameplay logic.',
    ],
  },
  {
    date: 'Oct 2025 – Apr 2026',
    title: 'Sevakam',
    subtitle: 'Service finder and provider mobile app',
    kind: 'Mobile',
    tools: ['Figma', 'Mobile', 'Team project'],
    repoUrl: 'https://github.com/Vichea-collab/SEVAKAM',
    details: [
      'Designed wireframes and high-fidelity UI flows in Figma.',
      'Built responsive service seeker and provider screens.',
      'Worked with teammates to connect frontend flows with backend services.',
    ],
  },
  {
    date: 'Jul 2025 – Aug 2025',
    title: 'QuickEats',
    subtitle: 'Food delivery web app',
    kind: 'Web',
    tools: ['MongoDB', 'Express', 'React', 'Node.js'],
    repoUrl: 'https://github.com/Vichea-collab/Food-Delivery-FullStack',
    details: [
      'Built a MERN application using MongoDB, Express, React, and Node.js.',
      'Connected frontend features with backend APIs.',
      'Implemented core flows for food listing, cart, and ordering.',
    ],
  },
  {
    date: 'Mar 2025 – Apr 2025',
    title: 'Fast Food',
    subtitle: 'React frontend web app',
    kind: 'Web',
    tools: ['React', 'Responsive UI'],
    repoUrl: 'https://github.com/Vichea-collab/Fast-Food-ReactJS',
    details: [
      'Developed responsive web pages using React.',
      'Implemented UI components and navigation structure.',
      'Focused on readable, user-friendly layout decisions.',
    ],
  },
  {
    date: 'Jan 2025 – Mar 2025',
    title: 'School Management System',
    subtitle: 'Java school project',
    kind: 'Java',
    tools: ['Java', 'OOP', 'CRUD'],
    repoUrl: 'https://github.com/fjnkhewgkfncsd/Project_java',
    details: [
      'Created admin and user roles.',
      'Managed student and lecturer data with CRUD functionality.',
      'Strengthened Java and object-oriented programming practice.',
    ],
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      'Angular',
      'React JS',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Responsive UI design',
      'Dark mode and i18n (EN/KH)',
    ],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'Python (FastAPI)', 'Java', 'REST API integration'],
  },
  {
    title: 'Mobile and tools',
    items: ['Telegram Mini App', 'Flutter', 'Figma', 'Git', 'GitHub', 'GitLab CI/CD', 'Docker'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
]

export const strengths = ['Teamwork', 'Problem-solving', 'Communication', 'Adaptability', 'Time management']

export const timeline = [
  {
    date: 'Apr 2026 – Oct 2026',
    title: 'Frontend developer',
    meta: 'CamCyber',
    description:
      'Frontend intern on the Training Management System, then built the Telegram Mini App, dark mode, and Khmer/English support for the Project Management System.',
  },
  {
    date: '2024 – Present',
    title: "Bachelor's degree in Computer Science",
    meta: 'Cambodia Academy of Digital Technology (CADT)',
    description: 'Specializing in software engineering and practical product development.',
  },
  {
    date: 'Mar 2024',
    title: 'Customer educator volunteer',
    meta: 'Digital Government Forum (DGF)',
    description:
      'Introduced Verify.gov.kh, guided visitors, and supported public engagement around digital identity. Received a certificate of volunteering in Apr 2024.',
  },
]

export const languages = [
  { name: 'Khmer', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
  { name: 'Chinese', level: 'Intermediate' },
]

export const quickFacts = [
  { value: projects.length, label: 'projects built' },
  { value: '2', label: 'CamCyber projects' },
  { value: languages.length, label: 'languages spoken' },
]
