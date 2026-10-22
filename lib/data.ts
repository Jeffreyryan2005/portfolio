export const siteConfig = {
  name: "Jeffrey Ryan",
  fullName: "Jeffrey Ryan R",
  title: "Software Developer & AI Builder",
  email: "ryanrajesh0@gmail.com",
  linkedin: "https://www.linkedin.com/in/jeffreyryan05",
  github: "https://github.com/Jeffreyryan2005",
  location: "Tirunelveli, India",
  resumeTagline: "Building scalable production systems and applied generative AI.",
  heroSubtitles: [
    "Software Developer",
    "Zoho Marketplace Alum",
    "VISAI '26 Hackathon Winner",
    "Full Stack & AI Engineer",
  ],
};

export const aboutData = {
  headline: "Engineering Scalable Production Systems & Applied Generative AI",
  description: `I am a Computer Science Engineering student and Software Developer who builds production-ready systems, enterprise integrations, and artificial intelligence applications.

Across four engineering internships — Zoho Corporation, Digisailor, AdroIT Technologies, and Infosys Springboard — I have built custom marketplace extensions for Zoho CRM, Desk, and Bigin, constructed full-stack web platforms, and delivered business intelligence systems.

Outside my internships, I actively compete in national engineering challenges — winning 1st Place at the VISAI 2026 Hackathon (Vel Tech Chennai) with an AI email triage engine, and shipping projects across ISRO's Bharatiya Antariksh Hackathon, Microsoft Agents League, and PromptWars.`,
  stats: [
    { label: "Internships", value: 4, suffix: "" },
    { label: "Hackathon Champion", value: 1, suffix: "st Place" },
    { label: "Industry Certifications", value: 8, suffix: "+" },
    { label: "GitHub Contributions", value: 300, suffix: "+" },
  ],
};

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Languages",
    icon: "Code2",
    skills: [
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Java" },
      { name: "C" },
      { name: "SQL" },
    ],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Figma" },
    ],
  },
  {
    category: "Backend & Systems",
    icon: "Server",
    skills: [
      { name: "Node.js" },
      { name: "FastAPI" },
      { name: "Express" },
      { name: "Flask" },
      { name: "REST APIs" },
      { name: "OAuth 2.0" },
    ],
  },
  {
    category: "Databases & ORM",
    icon: "Database",
    skills: [
      { name: "PostgreSQL" },
      { name: "Prisma ORM" },
      { name: "MongoDB" },
      { name: "MySQL" },
    ],
  },
  {
    category: "AI, ML & NLP",
    icon: "Sparkles",
    skills: [
      { name: "Google Gemini" },
      { name: "Groq LLaMA 3.3" },
      { name: "scikit-learn" },
      { name: "TF-IDF" },
      { name: "VADER Sentiment" },
      { name: "Pandas & NumPy" },
    ],
  },
  {
    category: "Cloud, Tools & Enterprise",
    icon: "Wrench",
    skills: [
      { name: "Zoho ZET SDK" },
      { name: "IBM Cognos" },
      { name: "AWS S3 / EC2 / SageMaker" },
      { name: "Docker" },
      { name: "Git & GitHub" },
      { name: "Vercel & Render" },
      { name: "Postman" },
    ],
  },
];

export const allSkillNames = skillsData.flatMap((cat) =>
  cat.skills.map((s) => s.name)
);

export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  type: string;
  description: string;
  highlights: string[];
}

export const experienceData: Experience[] = [
  {
    id: 1,
    role: "Software Developer / Marketplace Intern",
    company: "Zoho Corporation",
    duration: "Jul 2026 — Aug 2026",
    type: "Internship",
    description:
      "Engineered marketplace extensions across Zoho CRM, Desk, and Bigin.",
    highlights: [
      "Developed custom extensions using the Zoho Extension Toolkit (ZET) for CRM, Bigin, and Zoho Desk",
      "Integrated secure REST APIs with OAuth 2.0 and handled inter-widget communication protocols",
      "Engineered an AI-Powered Customer Support Assistant to automate ticket triage, CRM contextualization, and duplicate detection",
    ],
  },
  {
    id: 2,
    role: "Data Analysis Intern",
    company: "AdroIT Technologies",
    duration: "Mar 2026 — Apr 2026",
    type: "Internship",
    description:
      "Enterprise analytics and decision support.",
    highlights: [
      "Built interactive dashboards and KPI reports using IBM Cognos Analytics",
      "Analyzed multidimensional business datasets to derive actionable insights for stakeholders",
    ],
  },
  {
    id: 3,
    role: "Web Developer Intern",
    company: "Infosys Springboard",
    duration: "Oct 2025 — Dec 2025",
    type: "Internship",
    description:
      "Building production-grade applications at scale.",
    highlights: [
      "Engineered a smart civic engagement platform with role-based access control and live voting",
      "Designed relational database schemas and optimized backend workflows for scalability",
      "Implemented secure authentication and structured API routes",
    ],
  },
  {
    id: 4,
    role: "Full Stack Developer Intern",
    company: "Digisailor",
    duration: "Jan 2025 — Feb 2025",
    type: "Internship",
    description:
      "Delivered production web platforms for client requirements.",
    highlights: [
      "Developed responsive web applications using Next.js, HTML, CSS, and TypeScript",
      "Engineered backend persistence pipelines using Prisma ORM and PostgreSQL",
      "Delivered pixel-perfect UI components and client-facing interfaces",
    ],
  },
];

export interface Project {
  id: number;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  github?: string;
  live?: string;
  featured: boolean;
  gradient: string;
  stats: string[];
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "AI Email Triage System",
    tagline: "🥇 1st Place — VISAI 2026 Hackathon (Vel Tech Chennai)",
    description:
      "An intelligent email classification and ticket routing system built to automate enterprise inbox workflows. Leverages TF-IDF vectorization and NLP pipelines to categorize incoming queries, assess priority, and route them to designated departments.",
    techStack: ["Python", "FastAPI", "NLP", "TF-IDF", "VADER", "scikit-learn"],
    github: "https://github.com/Jeffreyryan2005",
    featured: true,
    gradient: "from-amber-500 to-orange-600",
    stats: ["1st Place Win", "Automated Triage", "Vel Tech Chennai"],
  },
  {
    id: 2,
    title: "CelebrationAI",
    tagline: "Real-time Event Planner with 120 Passing Tests",
    description:
      "A real-time AI celebration and event architecture assistant powered by Google Gemini 2.5 Flash. Features automated budget variance calculation, dynamic milestone timelines, vendor pipeline checklist tracking, and strict rate limiting.",
    techStack: ["Next.js 16", "TypeScript", "Google Gemini 2.5", "Tailwind CSS", "Zod"],
    github: "https://github.com/Jeffreyryan2005",
    featured: true,
    gradient: "from-blue-500 to-indigo-600",
    stats: ["120 Tests", "Gemini 2.5", "CSP Hardened"],
  },
  {
    id: 3,
    title: "Amazon Market Gap Detector",
    tagline: "Machine Learning E-Commerce Opportunity Analyzer",
    description:
      "An ML-powered market intelligence dashboard analyzing live product catalog data via RapidAPI. Employs TF-IDF similarity and sentiment analysis to identify underserved market niches and competitive product gaps.",
    techStack: ["React", "FastAPI", "Python", "scikit-learn", "RapidAPI"],
    live: "https://amazon-market-gap-detector.vercel.app",
    github: "https://github.com/Jeffreyryan2005",
    featured: true,
    gradient: "from-cyan-500 to-blue-600",
    stats: ["Live RapidAPI", "Sentiment Scoring", "FastAPI"],
  },
  {
    id: 4,
    title: "SkillForge",
    tagline: "Microsoft Agents League 2026 Hackathon Project",
    description:
      "An AI career skill gap analyzer engineered solo in ~2 days. Calculates skill match scores, renders interactive radar visualization charts, and formulates customized 30-day learning schedules.",
    techStack: ["Next.js 14", "Flask", "Groq LLaMA 3.3 70B", "Framer Motion", "Python"],
    live: "https://skillforge-opal.vercel.app",
    github: "https://github.com/Jeffreyryan2005",
    featured: false,
    gradient: "from-purple-500 to-pink-600",
    stats: ["Groq LLaMA 70B", "Radar Charts", "Vercel + Render"],
  },
  {
    id: 5,
    title: "PathFinder",
    tagline: "Live OpenStreetMap Graph Algorithm Visualizer",
    description:
      "A route optimization engine that queries OpenStreetMap network nodes and executes A*, Dijkstra's, and BFS graph pathfinding algorithms with real-time route rendering and step-by-step latency benchmarks.",
    techStack: ["Python", "DSA Graph Algorithms", "A*", "Dijkstra", "OpenStreetMap API"],
    github: "https://github.com/Jeffreyryan2005/PathFinder",
    featured: false,
    gradient: "from-emerald-500 to-teal-600",
    stats: ["A* & Dijkstra", "Real-time Nodes", "GIS Data"],
  },
];

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  icon: string;
}

export const certificationsData: Certification[] = [
  {
    id: 1,
    title: "Blockchain Technology",
    issuer: "NPTEL (IIT)",
    icon: "Layers",
  },
  {
    id: 2,
    title: "Cyber Security",
    issuer: "NPTEL (IIT)",
    icon: "Shield",
  },
  {
    id: 3,
    title: "Cloud Computing",
    issuer: "NPTEL (IIT)",
    icon: "Cloud",
  },
  {
    id: 4,
    title: "AWS Machine Learning Engineer Associate (MLA-C01)",
    issuer: "AWS × Coursera",
    icon: "Sparkles",
  },
  {
    id: 5,
    title: "Data Structures and Algorithms",
    issuer: "UC San Diego — Coursera",
    icon: "BookOpen",
  },
  {
    id: 6,
    title: "Meta Full Stack Developer Specialization",
    issuer: "Meta — Coursera",
    icon: "Code2",
  },
  {
    id: 7,
    title: "Master The Art of Full Stack Development",
    issuer: "GUVI × IITM Research Park",
    icon: "GraduationCap",
  },
  {
    id: 8,
    title: "Power BI Job Simulation",
    issuer: "PwC Switzerland — Forage",
    icon: "FileText",
  },
];

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const achievementsData: Achievement[] = [
  {
    id: 1,
    title: "🥇 1st Place — VISAI 2026 Hackathon",
    description:
      "Won first prize at Vel Tech Chennai for engineering the AI-Powered Centralized Email Triage System.",
    icon: "Trophy",
  },
  {
    id: 2,
    title: "🌟 Buddy Professional of the Year (2025–2026)",
    description:
      "Honored at SCAD College of Engineering & Technology Annual Day for exceptional leadership & engineering.",
    icon: "Award",
  },
  {
    id: 3,
    title: "🚀 ISRO Bharatiya Antariksh Hackathon",
    description:
      "Selected participant solving challenging space and geospatial payload technology problems.",
    icon: "Rocket",
  },
  {
    id: 4,
    title: "🤖 Microsoft Agents League Hackathon",
    description:
      "Built and deployed SkillForge with Groq LLaMA 3.3 70B and Next.js in ~2 days.",
    icon: "Sparkles",
  },
];

export const educationData = [
  {
    degree: "B.E. Computer Science & Engineering",
    institution: "SCAD College of Engineering & Technology",
    duration: "2023 — 2027",
    grade: "CGPA: 7.6",
  },
  {
    degree: "Higher Secondary Education (HSC)",
    institution: "Bell Matric. Hr. Sec. School",
    duration: "2022 — 2023",
    grade: "Score: 75%",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];
