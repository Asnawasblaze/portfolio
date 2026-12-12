export interface ExperienceItem {
  id: string;
  year: string;
  company: string;
  role: string;
  promotionNote?: string;
  period: string;
  highlights: string[];
  techStack?: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  org: string;
  period: string;
  category: string;
  summary: string;
  stack: string[];
  accent: string;
  link?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  subtitle?: string;
  url?: string;
  description: string;
  tag: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  cgpa: string;
  period: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  iconClass: string;
  description: string;
  topics: string[];
}

export const RESUME_PROFILE = {
  name: 'ASNAWAS A',
  shortName: 'ASNAWAS',
  location: 'Trichy, India',
  phone: '+91 9025884881',
  email: 'asnawasasnawas@gmail.com',
  linkedinLabel: 'linkedin.com/in/asnawas-asnawas',
  linkedinUrl: 'https://www.linkedin.com/in/asnawas-asnawas',
  githubUrl: 'https://github.com/Asnawasblaze',
  headlineTop: '// Product & Tech Lead',
  headlineBottom: 'Agentic AI & Full-Stack',
  summary:
    'Technology professional with experience in full-stack product development, Agentic AI workflow design, software architecture and technical team coordination. Progressed from development roles to product engineering and technology leadership across two organizations, with ongoing freelance contributions to AI agent and software development.',
  freelanceLinks: [
    { label: 'Akvorix', url: 'https://akvorix.com', role: 'Agentic AI Developer' },
    { label: 'Criza', url: 'https://criza.dev', role: 'Software & AI Developer' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cropnow',
    year: '2026',
    company: 'CropNow',
    role: 'Associate Product & Technology Lead',
    promotionNote: 'Promoted from Mobile Application Developer — Internship',
    period: 'Apr 2026 — Dec 2026',
    highlights: [
      'Led software architecture and technology-stack decisions for SEED, a rover product, covering manufacturing provisioning, customer onboarding, user dashboards, admin interfaces and device lifecycle management.',
      'Coordinated a three-member software team across cloud, DevOps, database and API development; allocated tasks, reviewed deliverables and reported progress to PMO and management.',
      'Redesigned Nest Dashboard 2.0, enhancing web UI/UX and functionality while removing redundant features.',
      'Developed the Nest device mobile application prototype using Flutter and collaborated on feature enhancements, security and caching.',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'AWS', 'Flutter'],
  },
  {
    id: 'infipost',
    year: '2025',
    company: 'Infipost Private Limited',
    role: 'Product Engineer',
    promotionNote: 'Promoted from Agentic AI Developer — Internship',
    period: 'Dec 2025 — Mar 2026',
    highlights: [
      'Promoted based on product workflow understanding and contributions to the development team; translated requirements into structured technical workflows and tasks.',
      'Developed frontend and backend components of Human Task, a service-provider booking platform, using React.js and Node.js.',
      'Designed system and task execution workflows for AI Task, an AI-powered platform for user-assigned and recurring tasks; explored integration with multiple LLM providers.',
      'Studied RAG, vector databases and MCP to inform the proposed architecture; scope focused on system and workflow design.',
    ],
    techStack: ['React.js', 'Node.js', 'LLMs', 'RAG', 'Vector DBs', 'MCP'],
  },
  {
    id: 'samsaj',
    year: '2021',
    company: 'Samsaj Info Tech',
    role: 'Web Development & Digital Marketing',
    promotionNote: 'Internship',
    period: 'Jun 2021 — Jul 2022',
    highlights: [
      'Developed and maintained 60+ web projects using HTML, CSS, JavaScript and WordPress; executed SEO, SMM and SEM strategies across 25+ projects.',
      'Leveraged AI-assisted marketing automation and contributed to CRM development and workflow optimization.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'WordPress', 'SEO/SEM', 'CRM'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'seed-rover',
    code: 'SYS // 01',
    title: 'SEED Rover Platform',
    org: 'CropNow',
    period: 'Apr 2026 — Dec 2026',
    category: 'Software Architecture & IoT Lifecycle',
    summary:
      'End-to-end software architecture for SEED rover operations: manufacturing provisioning, customer onboarding, user dashboards, admin interfaces, and full device lifecycle management.',
    stack: ['Python', 'Django', 'PostgreSQL', 'AWS'],
    accent: 'from-[#0bff60]/25 via-[#111827] to-[#08060E]',
    link: 'https://github.com/Asnawasblaze',
  },
  {
    id: 'nest-dashboard',
    code: 'SYS // 02',
    title: 'Nest Dashboard 2.0 & App',
    org: 'CropNow',
    period: 'Apr 2026 — Dec 2026',
    category: 'Web Redesign & Mobile Prototype',
    summary:
      'Redesigned Nest Dashboard 2.0 to streamline web UI/UX by eliminating redundant features, paired with a Flutter device mobile application prototype focused on security and caching.',
    stack: ['Flutter', 'Dart', 'Django', 'UI/UX', 'Caching'],
    accent: 'from-[#00FFFF]/20 via-[#111827] to-[#08060E]',
    link: 'https://github.com/Asnawasblaze',
  },
  {
    id: 'ai-task',
    code: 'SYS // 03',
    title: 'AI Task Workflow Engine',
    org: 'Infipost Private Limited',
    period: 'Dec 2025 — Mar 2026',
    category: 'Agentic AI & Multi-LLM Design',
    summary:
      'Architected system and task execution workflows for an AI-powered platform handling user-assigned and recurring tasks, grounded in multi-LLM integration, RAG, vector databases, and MCP.',
    stack: ['LLMs', 'RAG', 'MCP', 'Vector Databases'],
    accent: 'from-[#6D64A3]/35 via-[#111827] to-[#08060E]',
    link: 'https://github.com/Asnawasblaze',
  },
  {
    id: 'human-task',
    code: 'SYS // 04',
    title: 'Human Task Booking Platform',
    org: 'Infipost Private Limited',
    period: 'Dec 2025 — Mar 2026',
    category: 'Full-Stack Web Product',
    summary:
      'Built frontend and backend modules for a service-provider booking platform, translating product specifications into structured technical workflows and production features.',
    stack: ['React.js', 'Node.js', 'REST APIs'],
    accent: 'from-[#CCFF00]/20 via-[#111827] to-[#08060E]',
    link: 'https://github.com/Asnawasblaze',
  },
  {
    id: 'akvorix-criza',
    code: 'SYS // 05',
    title: 'Agentic AI & Automation Suite',
    org: 'Akvorix & Criza',
    period: 'Freelance · Ongoing',
    category: 'Freelance AI & Custom Software',
    summary:
      'Freelance engineering of autonomous AI agents, intelligent workflow automation, and custom software solutions across akvorix.com and criza.dev.',
    stack: ['LangChain', 'LangGraph', 'CrewAI', 'n8n'],
    accent: 'from-[#0bff60]/20 via-[#1a1a2e] to-[#08060E]',
    link: 'https://github.com/Asnawasblaze',
  },
  {
    id: 'samsaj-web',
    code: 'SYS // 06',
    title: '60+ Web & CRM Systems',
    org: 'Samsaj Info Tech',
    period: 'Jun 2021 — Jul 2022',
    category: 'Web Engineering & Growth Automation',
    summary:
      'Developed and maintained 60+ web projects with HTML, CSS, JavaScript, and WordPress alongside AI-assisted marketing automation, CRM development, and SEO/SMM/SEM across 25+ sites.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'WordPress', 'CRM'],
    accent: 'from-[#f59e0b]/20 via-[#111827] to-[#08060E]',
    link: 'https://github.com/Asnawasblaze',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: '01 // Programming Languages',
    items: ['Python', 'JavaScript', 'Dart'],
  },
  {
    id: 'genai',
    label: '02 // Generative AI & Agentic AI',
    items: [
      'LLMs',
      'LLM Integration',
      'AI Agents',
      'RAG',
      'MCP',
      'LangChain',
      'LangGraph',
      'LangSmith',
      'Langflow',
      'CrewAI',
      'Temporal',
      'Hermes Agent',
      'FAISS',
    ],
  },
  {
    id: 'automation',
    label: '03 // Automation & Integration',
    items: ['n8n', 'Workflow Automation', 'REST APIs', 'API Integration'],
  },
  {
    id: 'webmobile',
    label: '04 // Web & Mobile Development',
    items: [
      'React.js',
      'Node.js',
      'Django',
      'Flutter',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    id: 'cloud',
    label: '05 // Databases & Cloud',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Vector Databases',
      'AWS',
      'Azure',
      'Render',
      'Vercel',
    ],
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'akvorix',
    role: 'Agentic AI Developer',
    organization: 'Akvorix',
    subtitle: 'akvorix.com',
    url: 'https://akvorix.com',
    tag: 'FREELANCE',
    description:
      'Contribute on a freelance basis to AI agent development, intelligent workflow automation and Agentic AI solutions.',
  },
  {
    id: 'criza',
    role: 'Software & AI Developer',
    organization: 'Criza',
    subtitle: 'criza.dev',
    url: 'https://criza.dev',
    tag: 'FREELANCE',
    description:
      'Contribute on a freelance basis to custom software development, AI agent development and AI-powered automation solutions.',
  },
  {
    id: 'reva-ai-club',
    role: 'Session Facilitator',
    organization: 'Department AI Club — MCA, REVA University',
    tag: 'LEADERSHIP',
    description:
      'Conducted 5+ workshops and hands-on sessions on AI-powered coding and AI tools including n8n, Google AI Studio, Opal, Bonsai, OpenCode, Higgsfield, Antigravity, Claude and more.',
  },
  {
    id: 'jmc-dsa',
    role: 'Vice Chairman',
    organization: 'Department Student Association — BCA, Jamal Mohamed College',
    tag: 'LEADERSHIP',
    description:
      'Coordinated departmental events, student engagement activities and academic initiatives.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mca',
    institution: 'REVA University',
    degree: 'Master of Computer Applications (MCA)',
    cgpa: '8.21',
    period: 'Dec 2024 — Aug 2026',
  },
  {
    id: 'bca',
    institution: 'Jamal Mohamed College',
    degree: 'Bachelor of Computer Applications (BCA)',
    cgpa: '7.68',
    period: 'Sep 2020 — Aug 2024',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'django-mastery',
    title: 'Django Mastery',
    issuer: 'Mevi Technologies',
    period: 'Jul 2025',
    iconClass: 'fa-solid fa-layer-group',
    description:
      'Focused backend engineering training covering Django architecture, ORM modeling, RESTful API design, authentication flows, and scalable web application patterns.',
    topics: ['Python', 'Django', 'ORM & Migrations', 'REST APIs'],
  },
  {
    id: 'networking',
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Coursera',
    period: 'Jul 2025',
    iconClass: 'fa-solid fa-network-wired',
    description:
      'Foundational networking certification covering TCP/IP protocols, DNS, routing, cloud network fundamentals, and troubleshooting modern networked systems.',
    topics: ['TCP/IP', 'DNS & Routing', 'Cloud Networking', 'Troubleshooting'],
  },
  {
    id: 'code-to-cloud',
    title: 'Code to Cloud (DevOps & Deployment)',
    issuer: 'Mevi Technologies',
    period: 'Apr 2025',
    iconClass: 'fa-solid fa-cloud-arrow-up',
    description:
      'Hands-on training covering DevOps pipelines, continuous integration, cloud hosting, environment configuration, and production deployment workflows.',
    topics: ['DevOps Pipelines', 'CI/CD', 'Cloud Deployment', 'Infrastructure'],
  },
  {
    id: 'python-prompt',
    title: 'Basics of Python; Prompt Engineering',
    issuer: 'Infosys Springboard',
    period: 'Feb — Mar 2025',
    iconClass: 'fa-brands fa-python',
    description:
      'Dual-track certification covering core Python programming fundamentals alongside structured prompt engineering techniques for LLM-driven workflows.',
    topics: ['Python Basics', 'Prompt Engineering', 'LLM Workflows'],
  },
  {
    id: 'sql-beginners',
    title: 'SQL for Beginners',
    issuer: 'Udemy',
    period: 'Nov 2023',
    iconClass: 'fa-solid fa-database',
    description:
      'Relational database certification covering SQL querying, joins, aggregations, schema design, and structured data retrieval.',
    topics: ['SQL Queries', 'Joins & Aggregations', 'Relational Databases'],
  },
];
