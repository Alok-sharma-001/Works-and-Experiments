export interface CaseStudy {
  id: 'density' | 'arambh' | 'posham-pa';
  index: string;
  title: string;
  domain: string;
  image: string;
  category: string;
  role: string;
  status: string;
  liveUrl: string;
  tagline: string;
  summary: string;
  problem: string;
  uxApproach: string;
  decisions: string[];
  deliverables: string[];
  stack: string[];
  palette: { label: string; hex: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'arambh',
    index: '01',
    title: 'Arambh',
    domain: 'arambh.vercel.app',
    image: '/projects/arambh.png',
    category: 'EdTech · Gamified Coding Platform',
    role: 'Product Design & Frontend Architecture',
    status: 'Live on Vercel',
    liveUrl: 'https://arambh-git-main-alok-sharma-001s-projects.vercel.app/',
    tagline: 'Making step-by-step code debugging feel like exploring a world map.',
    summary:
      'A quest-driven coding platform combining world/region progression maps, an embedded Monaco editor with line-by-line execution steps, boss challenges, and certificates.',
    problem:
      'Traditional coding tutorials feel static and overwhelming for beginners—users drop off when code execution is invisible and progress feels disconnected.',
    uxApproach:
      'Paired moody, focused studio atmosphere with two complementary progression views (World Map and Region Map) and an interactive debugger inside the lesson arena.',
    decisions: [
      'Route-aware map navigation so finishing a lesson or boss challenge returns learners to their exact starting map.',
      'Line-by-line interactive debugger inside the Monaco editor to make execution state tangible.',
      'Optimistic feedback states on polls and progress actions so the UI stays responsive under latency.',
    ],
    deliverables: [
      'World & Region progression UX',
      'Lesson & debugger workspace',
      'Auth & Guild onboarding',
      'Multilingual UI (i18n)',
    ],
    stack: ['React', 'TypeScript', 'Zustand', 'Monaco Editor', 'PixiJS', 'FastAPI', 'PostgreSQL'],
    palette: [
      { label: 'Obsidian', hex: '#09090B' },
      { label: 'Warm Cream', hex: '#F5E6D3' },
      { label: 'Gold', hex: '#C8A45E' },
    ],
  },
  {
    id: 'posham-pa',
    index: '02',
    title: 'Posham Pa',
    domain: 'hotel-website.vercel.app',
    image: '/projects/posham-pa.png',
    category: 'Hospitality · Brand & Ordering Experience',
    role: 'UI/UX Design & Frontend Development',
    status: 'Live on Vercel',
    liveUrl: 'https://hotel-website-58dqp88oo-alok-sharma-001s-projects.vercel.app',
    tagline: 'Warm, tactile hospitality storytelling paired with friction-free table & menu flows.',
    summary:
      'Digital storefront for an organic farm-to-table restaurant in Gwalior—combining editorial typography, category-filtered menu browsing, persistent cart, table booking, and gallery lightbox.',
    problem:
      'Local restaurant sites are often either static PDFs with broken mobile layouts or generic templates that fail to convey ambiance and make ordering or reserving tedious.',
    uxApproach:
      'Crafted an earthy cream-and-forest editorial palette inspired by outdoor terrace dining, keeping menu discovery, dish details, cart state, and table reservations within one cohesive flow.',
    decisions: [
      'Instant category filters (All, Starters, Mains, Coffee) with dish detail modals instead of page reloads.',
      'Slide-over cart drawer and reservation modal with localStorage persistence across visits.',
      'Dark/light theme toggle and structured JSON-LD Restaurant schema for local search discoverability.',
    ],
    deliverables: [
      'Editorial brand UI',
      'Filterable menu & cart drawer',
      'Table reservation flow',
      'Gallery lightbox & SEO schema',
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'JSON-LD SEO', 'localStorage'],
    palette: [
      { label: 'Cream', hex: '#F7F3EE' },
      { label: 'Forest', hex: '#3D5A4C' },
      { label: 'Espresso', hex: '#2A2520' },
    ],
  },
  {
    id: 'density',
    index: '03',
    title: 'Density Resume Builder',
    domain: 'densityresumebuilder.in',
    image: '/projects/density.png',
    category: 'SaaS Product · Career Tooling',
    role: 'UI/UX Design & Full-Stack Build',
    status: 'Live Product',
    liveUrl: 'https://www.densityresumebuilder.in/',
    tagline: 'Turning stressful resume formatting into a structured, ATS-aware writing flow.',
    summary:
      'An end-to-end resume studio featuring curated templates, an instant ATS compatibility score checker, and an AI-assisted bullet rewriter built for clarity over clutter.',
    problem:
      'Job seekers struggle with bloated document editors, unpredictable ATS parsing failures, and generic bullet phrasing—often spending hours fixing margins instead of improving content.',
    uxApproach:
      'Designed a distraction-free workspace with structured section inputs, live print-accurate preview, and contextual ATS + AI rewrite feedback right where the user writes.',
    decisions: [
      'Live ATS score breakdown paired directly with actionable keyword gaps instead of opaque ratings.',
      'One-click AI bullet rewriter positioned inline beside experience fields to preserve user control.',
      'Template switcher with consistent typographic hierarchy so changing layouts never breaks flow.',
    ],
    deliverables: [
      'Multi-template layout system',
      'ATS score feedback UI',
      'Inline AI rewrite workflow',
      'Live print-ready preview',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'ATS Scoring', 'AI Rewriter'],
    palette: [
      { label: 'Paper', hex: '#FAF8F3' },
      { label: 'Ink', hex: '#141413' },
      { label: 'Emerald', hex: '#10B981' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Frame the Problem',
    detail:
      'Audit user friction, map core journeys, and remove steps that add unnecessary cognitive load.',
  },
  {
    num: '02',
    title: 'Structure & Wireframe',
    detail:
      'Define information architecture, edge cases, and low-fidelity flows before visual styling.',
  },
  {
    num: '03',
    title: 'Build Design Systems',
    detail:
      'Establish clear typographic hierarchy, accessible contrast tokens, and consistent spacing.',
  },
  {
    num: '04',
    title: 'Prototype & Ship',
    detail:
      'Validate interactions directly in React & TypeScript so shipped software matches design intent.',
  },
];

export const TOOLKIT = [
  'UI/UX Architecture',
  'Wireframing & User Flows',
  'Design Systems',
  'Responsive Web Design',
  'Figma',
  'React & TypeScript',
  'Next.js',
  'Tailwind CSS',
  'Node.js & FastAPI',
  'PostgreSQL & MongoDB',
];
