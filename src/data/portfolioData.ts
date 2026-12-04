export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Full-Stack' | 'UI/UX Design' | 'Web App';
  year: string;
  role: string;
  summary: string;
  impactMetric: string;
  stack: string[];
  image: string;
  imageAlt: string;
  accentHex: string;
  architectureNotes: string[];
  outcomes: string[];
  liveUrl: string;
  repoUrl: string;
  featuredSpan: boolean;
}

export interface SkillGroup {
  index: string;
  title: string;
  accentHex: string;
  skills: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  verifyUrl: string;
  accentHex: string;
  image?: string;
}

export interface IndustryVisitItem {
  id: string;
  company: string;
  companyMark: string;
  accentHex: string;
  eventType: 'Company Visit' | 'Tech Seminar' | 'Industry Immersion';
  location: string;
  date: string;
  takeaway: string;
  image?: string;
  companyLogo?: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'x' | 'dribbble' | 'email';
  label: string;
  handle: string;
  href: string;
}

export const OWNER_PROFILE = {
  name: 'Ivanne Tripoli',
  handle: '@ivannetripoli',
  githubUsername: 'Ivanne359',
  githubUrl: 'https://github.com/Ivanne359',
  role: 'Web Designer & Developer',
  age: 22,
  degree: 'BS Information Technology',
  location: 'Philippines',
  availability: 'Open for Internships, Freelance & Junior Roles',
  preferredContact: 'Email or LinkedIn',
  responseTime: 'Within 24 hours',
  email: 'ivannetripoli123@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/ivannetripoli',
  avatar: '/src/assets/images/avatar_ivanne_portrait_1796362761076.jpg',
  avatarAlt: 'Portrait of Ivanne Tripoli, Web Designer and Developer',
  heroHeadline: 'I’m Ivanne Tripoli',
  heroTypedRoles: [
    'Web Designer & Developer',
    'UI/UX Designer',
    'Full-Stack Web Developer',
    'Creative App Builder',
  ],
  bio: 'A 22-year-old creative web and app developer with a passion for designing and building clean, modern, and meaningful digital experiences. I’m currently pursuing a Bachelor of Science in Information Technology, where I’ve developed a strong foundation in web development, UI/UX design, and problem-solving. I aspire to create visually appealing, user-friendly websites and digital solutions that combine creativity and functionality.',
  aboutFocus:
    'I focus on turning complex user flows into clean, responsive interfaces—designing prototypes in Figma and Adobe XD before building them with React, Node.js, Express.js, PHP, and MySQL.',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Frontend',
    accentHex: '#C8FA19',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    index: '02',
    title: 'Backend',
    accentHex: '#D4BEFF',
    skills: ['PHP', 'Node.js', 'Express.js', 'MySQL'],
  },
  {
    index: '03',
    title: 'Design Tools',
    accentHex: '#FF6B1A',
    skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
  },
];

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Define user goals and simplify confusing steps.',
  },
  {
    step: '02',
    title: 'Design',
    summary: 'Wireframe and prototype clean layouts in Figma & Adobe XD.',
  },
  {
    step: '03',
    title: 'Develop',
    summary: 'Build responsive UI in React backed by Node.js, PHP & MySQL.',
  },
  {
    step: '04',
    title: 'Refine',
    summary: 'Test mobile usability, accessibility, and page speed.',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'campus-hub-portal',
    title: 'CampusHub Student Portal Redesign',
    category: 'UI/UX Design',
    year: '2026',
    role: 'UX Designer & Frontend Dev',
    summary:
      'Redesigned a university enrollment dashboard into a clean, mobile-friendly React web app with a three-step registration flow.',
    impactMetric: '48% faster simulated enrollment',
    stack: ['Figma', 'React', 'JavaScript', 'CSS'],
    image: '/src/assets/images/project_kinetic_type_1796362760912.jpg',
    imageAlt: 'CampusHub UI/UX project preview image',
    accentHex: '#C8FA19',
    architectureNotes: [
      'Mapped core student registration pain points into a clear three-step UI.',
      'Built responsive React views with accessible form validation.',
    ],
    outcomes: [
      '48% faster simulated task completion across mobile tests',
      'Clean component structure ready for live screenshot updates',
    ],
    liveUrl: 'https://github.com/Ivanne359',
    repoUrl: 'https://github.com/Ivanne359',
    featuredSpan: true,
  },
  {
    id: 'localbiz-pos-inventory',
    title: 'KioskFlow Inventory & Order System',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Developer',
    summary:
      'Lightweight stock and order tracker for small retail shops built with PHP, MySQL, and responsive HTML/CSS cards.',
    impactMetric: '3x faster daily stock checks',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image: '/src/assets/images/project_telemetry_studio_1796362760104.jpg',
    imageAlt: 'KioskFlow full-stack inventory project preview image',
    accentHex: '#FF2A85',
    architectureNotes: [
      'Normalized MySQL schema for products, orders, and low-stock alerts.',
      'Instant JavaScript search filter for quick counter lookup.',
    ],
    outcomes: [
      'Replaced manual spreadsheets with real-time daily stock summaries',
      'Mobile and tablet friendly layout for counter staff',
    ],
    liveUrl: 'https://github.com/Ivanne359',
    repoUrl: 'https://github.com/Ivanne359',
    featuredSpan: false,
  },
  {
    id: 'atelier-creative-storefront',
    title: 'CraftGrid Storefront & Brand System',
    category: 'Web App',
    year: '2025',
    role: 'Web Designer & Developer',
    summary:
      'Custom brand visuals in Illustrator and Photoshop paired with a fast React, Node.js, and Express.js storefront.',
    impactMetric: '0.7s load · +38% cart completion',
    stack: ['React', 'Node.js', 'Express.js', 'Illustrator', 'Photoshop'],
    image: '/src/assets/images/project_editorial_commerce_1796362760122.jpg',
    imageAlt: 'CraftGrid web app and brand design preview image',
    accentHex: '#FF6B1A',
    architectureNotes: [
      'Designed vector icons in Illustrator and optimized product shots in Photoshop.',
      'Connected Express.js catalog endpoints to a smooth React cart drawer.',
    ],
    outcomes: [
      'Sub-second initial page load on mobile connections',
      'Seamless category filtering without full-page reloads',
    ],
    liveUrl: 'https://github.com/Ivanne359',
    repoUrl: 'https://github.com/Ivanne359',
    featuredSpan: false,
  },
  {
    id: 'devtrack-api-workbench',
    title: 'TaskPulse Team Board & API',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    summary:
      'Collaborative sprint board powered by React, Express.js, and MySQL to track milestones and team tasks cleanly.',
    impactMetric: '100% sprint visibility across 4 teams',
    stack: ['React', 'Express.js', 'MySQL', 'Figma'],
    image: '/src/assets/images/project_cloud_mesh_1796362759301.jpg',
    imageAlt: 'TaskPulse collaborative web app project preview image',
    accentHex: '#294BFF',
    architectureNotes: [
      'Prototyped clean status columns in Figma before implementing in React.',
      'Used parameterized MySQL queries in Express.js for safe task updates.',
    ],
    outcomes: [
      'Used across student capstone sprints for clear task ownership',
      'Fast keyboard-friendly card updates',
    ],
    liveUrl: 'https://github.com/Ivanne359',
    repoUrl: 'https://github.com/Ivanne359',
    featuredSpan: true,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-ux-design',
    title: 'Google UX Design Foundations',
    issuer: 'Coursera · Google',
    year: '2026',
    credentialId: 'GUX-2026-IT01',
    verifyUrl: 'https://linkedin.com/in/ivannetripoli',
    accentHex: '#C8FA19',
  },
  {
    id: 'cert-responsive-web',
    title: 'Responsive Web Design & JavaScript',
    issuer: 'freeCodeCamp',
    year: '2025',
    credentialId: 'FCC-RWD-2025',
    verifyUrl: 'https://linkedin.com/in/ivannetripoli',
    accentHex: '#D4BEFF',
  },
  {
    id: 'cert-fullstack-node',
    title: 'React & Node.js Full-Stack Workshop',
    issuer: 'IT Department Training',
    year: '2025',
    credentialId: 'BSIT-FS-2025',
    verifyUrl: 'https://linkedin.com/in/ivannetripoli',
    accentHex: '#FF2A85',
  },
  {
    id: 'cert-php-mysql',
    title: 'PHP & MySQL Web Systems',
    issuer: 'IT Skills Academy',
    year: '2024',
    credentialId: 'SQL-PHP-2024',
    verifyUrl: 'https://linkedin.com/in/ivannetripoli',
    accentHex: '#FF6B1A',
  },
];

export const INDUSTRY_VISITS: IndustryVisitItem[] = [
  {
    id: 'visit-cloud-center',
    company: 'Enterprise Software & Cloud Center',
    companyMark: 'ESC',
    accentHex: '#C8FA19',
    eventType: 'Company Visit',
    location: 'IT Park, Cebu',
    date: '2026',
    takeaway: 'Observed agile sprint workflows, UX-to-dev handoff, and live team collaboration.',
  },
  {
    id: 'visit-telecom-lab',
    company: 'Digital Innovation & Network Lab',
    companyMark: 'DIN',
    accentHex: '#294BFF',
    eventType: 'Industry Immersion',
    location: 'BGC, Taguig',
    date: '2025',
    takeaway: 'Explored mobile-first portals, scalable APIs, and production reliability practices.',
  },
  {
    id: 'visit-devcon-summit',
    company: 'Regional Web & UI/UX Summit',
    companyMark: 'RWU',
    accentHex: '#FF2A85',
    eventType: 'Tech Seminar',
    location: 'University Convention',
    date: '2025',
    takeaway: 'Attended hands-on sessions on Figma design systems, React patterns, and accessibility.',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/ivannetripoli', href: 'https://linkedin.com/in/ivannetripoli' },
  { id: 'github', label: 'GitHub', handle: '@Ivanne359', href: 'https://github.com/Ivanne359' },
  { id: 'x', label: 'X / Twitter', handle: '@ivannetripoli', href: 'https://x.com/ivannetripoli' },
  { id: 'dribbble', label: 'Dribbble', handle: 'ivannetripoli', href: 'https://dribbble.com' },
  { id: 'email', label: 'Email', handle: 'ivannetripoli123@gmail.com', href: 'mailto:ivannetripoli123@gmail.com' },
];
