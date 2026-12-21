/**
 * Single source of truth for all portfolio content.
 *
 * RULE: only verified facts live here (source: Shreya's resume + the brief).
 * Optional fields left empty are simply not rendered — the UI never shows
 * placeholder text.
 *
 * Copy in `about`, `site.headline` and `site.intro` comes from Shreya's own brief.
 */

export type Link = { label: string; href: string };

export const site = {
  name: "Shreya Sudhakar",
  /** Short mark shown in the navbar. */
  mark: "SHREYA.S",
  /** Public URL once deployed, e.g. "https://shreyasudhakar.dev" — used for SEO metadata. */
  url: "",
  role: "Software Engineer · AI/ML Developer · Full-Stack Builder",
  eyebrow: "Software Engineering / Artificial Intelligence",
  /** Hero heading lines. Wrap words in [brackets] to give them the cyan→violet highlight. */
  headline: ["Building the", "[intelligence] behind", "[what's next]."],
  intro:
    "I'm Shreya Sudhakar — a Computer Science undergraduate, software developer, and AI/ML enthusiast passionate about building intelligent systems and scalable software.",
  identities: ["Software Engineer", "AI/ML Developer", "Full Stack Builder"],
  /** Technical annotations around the hero visual. */
  system: [
    ["SYSTEM.STATUS", "ONLINE"],
    ["LOCATION", "INDIA"],
    ["FOCUS", "AI + SOFTWARE ENGINEERING"],
    ["VERSION", "2026.01"],
  ] as [string, string][],
  contactHeadline: "Have an interesting problem to solve?",
  contactIntro:
    "I'm always interested in meaningful engineering challenges, collaborations, research opportunities, and innovative ideas.",
  availability: "Open to SDE internships",

  email: "shreya.sudhakar10@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreya-sudhakar-61120a3b0/",
  github: "https://github.com/shreya28",
  /** PDF lives at /public/resume.pdf — resume buttons appear only when it exists. */
  resumeFile: "resume.pdf",
};

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  institution: "SRM Institute of Science and Technology",
  institutionShort: "SRMIST",
  years: "2025 – 2029",
  graduation: "2029",
  cgpa: "9.88",
  cgpaScale: "10",
  schooling: [
    { level: "CBSE Class XII", school: "Hope Hall Foundation School, New Delhi", score: "91.2%" },
    { level: "CBSE Class X", school: "Delhi Public School, R.K. Puram, New Delhi", score: "95.4%" },
  ],
  spokenLanguages: ["English", "Tamil", "Hindi", "French", "Japanese", "Korean", "Sanskrit"],
};

export const about = {
  heading: "Beyond writing code.",
  paragraphs: [
    "I'm Shreya Sudhakar, pursuing B.Tech in Computer Science and Engineering at SRM Institute of Science and Technology.",
    "I enjoy engineering software systems, exploring artificial intelligence, developing full-stack applications, and solving challenging technical problems.",
    "My interests span software engineering, machine learning, generative AI, backend architecture, and intelligent automation.",
    "I believe in learning by building — transforming technical concepts into functional, scalable products.",
  ],
  highlights: [
    ["Degree", "B.Tech Computer Science & Engineering"],
    ["Institution", "SRM Institute of Science and Technology"],
    ["CGPA", "9.88 / 10"],
    ["Expected graduation", "2029"],
  ] as [string, string][],
  philosophy: [
    ["Build", "Turn ideas into working products."],
    ["Engineer", "Focus on architecture, scalability, and reliability."],
    ["Explore", "Continuously investigate emerging technologies."],
    ["Improve", "Learn, experiment, and iterate."],
  ] as [string, string][],
};

export type Experience = {
  organization: string;
  role: string;
  period?: string;
  /** Work mode / location, e.g. "Hybrid · Chennai". */
  type?: string;
  summary?: string;
  contributions?: string[];
  technologies?: string[];
};

export const experience: Experience[] = [
  {
    organization: "StudAI One",
    role: "AI/ML Engineer Intern",
    period: "Oct 2026 — Present",
    type: "Hybrid · Chennai",
    // Public-facing: outcomes only, no internal architecture or cost details.
    contributions: [
      "Build and improve LLM-powered product features using prompt design, retrieval-augmented generation, tool calling and structured outputs.",
      "Set up evaluations that measure answer quality, catch errors and hallucinations, and track improvement over time.",
    ],
    technologies: ["LLMs", "RAG", "Tool calling", "Evaluations"],
  },
  {
    organization: "Google Gemini AI Trials",
    role: "Google Gemini AI Campus Ambassador Intern",
    period: "Oct 2026 — Present",
    contributions: [
      "Selected as a campus ambassador to explore Gemini's capabilities, AI-powered tools and practical applications.",
      "Support hands-on generative AI learning, technical workshops and campus engagement around Google's AI ecosystem.",
    ],
    technologies: ["Gemini", "Generative AI", "Workshops"],
  },
  {
    organization: "Genospark",
    role: "Full-Stack Developer Intern",
    period: "Aug 2026 — Nov 2026",
    type: "3 months · 20+ hours/week",
    contributions: [
      "Developed Next.js frontend features, integrated backend APIs, and implemented database connectivity and authentication.",
      "Feature development, debugging and unit testing following an MVC-based architecture with Prisma.",
    ],
    technologies: ["Next.js", "Prisma", "REST APIs", "Authentication"],
  },
  {
    organization: "Accemberg Technologies",
    role: "Software Engineer Intern",
    period: "Oct 2026 — Nov 2026",
    type: "Hybrid · Chennai",
    contributions: [
      "Worked on full-stack development with React and Node.js, rapid MVP deployment and custom enterprise platforms, reporting to the Director and CTO.",
      "Integrated AI/ML capabilities (LLMs, NLP) and built automation and IoT solutions.",
      "Designed system architecture and microservices; managed cloud infrastructure on AWS and GCP with Kubernetes.",
    ],
    technologies: ["React", "Node.js", "LLMs", "NLP", "AWS", "GCP", "Kubernetes"],
  },
  {
    organization: "NeuraMorphix Technologies",
    role: "Founding Team Member (AI/ML)",
    period: "Nov 2026",
    type: "On-site · Chennai",
    contributions: [
      "Helped build and test AI/ML models for a privacy-first, non-diagnostic health AI platform that matches biological profiles.",
      "Supported data preprocessing, feature engineering and model evaluation, and documented experiments.",
    ],
    technologies: ["Machine Learning", "Feature engineering", "Model evaluation"],
  },
  {
    organization: "MyDearDaddy.com",
    role: "Software Engineer Intern",
    period: "Nov 2026",
    contributions: [
      "Built reusable UI automation scripts from validated test scenarios to support regression testing of AI-powered products.",
      "Used AI-assisted tools to generate test cases and find coverage gaps; reported defects with reproducible steps and verified fixes.",
    ],
    technologies: ["UI automation", "Regression testing", "AI-assisted QA"],
  },
  {
    organization: "BSERC",
    role: "Def-Space AI Tech Intern (Generative AI)",
    period: "2026",
    type: "New Delhi",
    contributions: [
      "Built three zero-dependency, single-file web tools in vanilla JavaScript, covering CSS Grid/Flexbox, dark mode, SVG/SMIL animation and Canvas.",
      "Consistent-hashing simulator (FNV-1a ring with virtual nodes): 12–19% of keys moved versus about 80% with mod-N; peak load cut from 1.9× to 1.08×.",
      "DSA dashboard (Big-O cards, quiz, localStorage) and a cloud cost explorer with duplicate-charge detection and a 12-month forecast.",
      "Source-grounded AI notebook over 9 sources with per-claim citations; responsive testing fixed 5 bugs over 3 iterations.",
    ],
    technologies: ["JavaScript (ES6+)", "HTML5", "CSS3", "SVG", "Canvas", "Gemini Notebook"],
  },
  {
    organization: "AI & ML in Electronic Cooling",
    role: "Summer Intern",
    period: "2026",
    contributions: ["AI/ML-focused summer capstone programme on electronic cooling."],
    technologies: ["Machine Learning"],
  },
  {
    organization: "SmartRoute AI @ SRMIST",
    role: "Undergraduate Researcher (UROP)",
    type: "Supervised by Dr. Subash R.",
    contributions: [
      "Researching reinforcement learning and generative AI for real-time path planning of autonomous vehicles, drones and delivery robots.",
      "Learns from live geospatial data (traffic, terrain, weather, closures, energy); GAN and diffusion scenarios train the RL agent.",
      "Rewards balance time, energy and safety; a SUMO/OpenStreetMap prototype with a dashboard compares optimised and conventional routes.",
      "Paper in preparation for a Q1-indexed IEEE journal.",
    ],
    technologies: ["Python", "Stable-Baselines3", "RLlib", "PyTorch", "SUMO", "OpenStreetMap", "GeoPandas", "Streamlit"],
  },
];

export type ProjectVisual = "bondly" | "career" | "route" | "session" | "zolra" | "twin" | "diet" | "food";

export type Project = {
  id: string;
  name: string;
  category: string;
  /** What it is / the problem it addresses. */
  description: string;
  /** How it is built. Leave empty when not yet documented. */
  approach?: string;
  /** Hex accent used for this project's visual identity. */
  accent: string;
  visual: ProjectVisual;
  stack?: string[];
  features?: string[];
  /** Only real URLs. Leave empty and the button is not shown. */
  github?: string;
  live?: string;
  /** Recorded walkthrough of the product. */
  demo?: string;
};

/** Featured, in display order. FoodVerse leads and gets the largest treatment. */
export const projects: Project[] = [
  {
    id: "foodverse",
    name: "FoodVerse",
    category: "AI / Agentic AI / RAG / Full Stack",
    description:
      "An agentic AI food companion for college students that plans what to eat around budget, taste, nutrition and what is open nearby.",
    approach:
      "A FastAPI back end runs eight specialised agents over a hybrid RAG layer and three scikit-learn models; a Next.js front end; PostgreSQL on Neon; Gemini and Groq LLMs; deployed on Vercel.",
    accent: "#FF8A3D",
    visual: "food",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "RAG", "Gemini API", "Groq", "scikit-learn", "Vercel"],
    features: [
      "Eight specialised agents (taste profile, budget, discovery, live menus, availability, nutrition, last-call deals, experience planning) that an orchestrator runs per request.",
      "Hybrid RAG: keyword search plus 768-dimension Gemini embeddings, merged with reciprocal rank fusion, so answers cite real menu and policy data.",
      "scikit-learn models: a hybrid recommender, a HistGradientBoosting demand forecast and a budget forecast that feed one ranking score.",
      "Pocket budget tracker, NutriLens nutrition view and data pipelines on scheduled Postgres jobs.",
    ],
    live: "https://foodverse-beige-mu.vercel.app",
    demo: "https://drive.google.com/file/d/1OXxKPxntMSLTXQZwSzvcGtdnQZwgH1JC/view?usp=sharing",
  },
  {
    id: "smartroute",
    name: "SmartRoute AI",
    category: "AI / Machine Learning / Autonomous Navigation",
    description: "A reinforcement learning and generative AI-powered routing system for autonomous navigation.",
    approach:
      "Combines reinforcement learning and generative traffic scenarios to investigate robust autonomous routing under dynamic disruptions.",
    accent: "#00F5FF",
    visual: "route",
    stack: ["Python", "FastAPI", "Reinforcement Learning", "MaskablePPO", "SUMO", "PostgreSQL", "PostGIS", "Redis", "Docker"],
    features: [
      "RL agent trained on GAN- and diffusion-generated traffic scenarios.",
      "Simulation on SUMO with OpenStreetMap road networks.",
      "Dashboard to visualise planned routes.",
    ],
  },
  {
    id: "zolra",
    name: "Zolra",
    category: "Full Stack / SaaS / AI",
    description: "An AI operating system for founders, with cohort tools for incubators.",
    approach: "Next.js and TypeScript on the front end, a FastAPI back end, PostgreSQL and Redis.",
    accent: "#9B8CFF",
    visual: "zolra",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Redis"],
    features: [
      "Cohort tools for incubators: weekly founder check-ins, at-risk alerts, and CSV import of startups and mentors.",
      "Pre-launch technical audit that hardened sign-in, session security, database backups and health checks.",
      "Fixed two subscription billing bugs (plan upgrade, account deletion) and covered both with automated tests.",
    ],
    live: "https://zolra.ai",
  },
  {
    id: "careerflow",
    name: "CareerFlow AI",
    category: "Full Stack / Generative AI / SaaS",
    description: "An AI-powered career platform designed to improve resume analysis and career preparation.",
    approach:
      "Next.js API routes with Prisma and PostgreSQL behind a single dashboard; resume analysis runs on the Gemini API; authentication with Better Auth; deployed on Vercel.",
    accent: "#8FB0FF",
    visual: "career",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "REST APIs", "Authentication", "Gemini API"],
    features: [
      "Track internship and job applications and interviews, with activity analytics.",
      "AI resume analyser that scores resumes, checks ATS compatibility and suggests fixes.",
      "Career roadmap module for goals, skills and milestones.",
    ],
    live: "https://careerflow-ai-alpha.vercel.app",
    github: "https://github.com/shreya28/careerflow-ai",
  },
  {
    id: "bondly",
    name: "BONDLY",
    category: "Android / AI / Product Engineering",
    description: "An AI-powered personal relationships, memories, and celebration platform.",
    accent: "#FF7A9A",
    visual: "bondly",
    stack: ["Android", "Firebase", "PostgreSQL", "Backend APIs", "AI integrations"],
  },
  {
    id: "industrialtwin",
    name: "Industrial Twin AI",
    category: "AI / Industrial Intelligence / Digital Twins",
    description: "A self-learning industrial digital twin focused on intelligent data center cooling systems.",
    accent: "#FFB454",
    visual: "twin",
  },
  {
    id: "diet-planner",
    name: "Diet Planner",
    category: "Full Stack Development",
    description: "A web-based diet planning application with backend APIs, database integration, and meal management.",
    approach: "Calculates BMI and daily calorie needs from a user's profile, with meal logging for calories and protein.",
    accent: "#B6FF5C",
    visual: "diet",
    stack: ["Next.js", "Prisma", "SQL", "C++"],
    features: [
      "BMI and daily calorie targets from age, height, weight, goal and activity level.",
      "Meal logging with calories and protein.",
    ],
  },
];

/** Smaller builds listed under the featured work. */
export const moreProjects: { name: string; category: string; description: string; href?: string }[] = [
  {
    name: "Session Risk Copilot",
    category: "AI Security",
    description:
      "An AI layer for post-login session security that scores session events and decides whether to allow, require MFA or block — tested on 5 simulated attacks, with a 4-tool LLM agent and RAG over security playbooks. IDs are hashed before any LLM call.",
    href: "https://github.com/shreya28/session-risk-copilot",
  },
  {
    name: "Lumen File Explorer",
    category: "Desktop App",
    description:
      "A Python desktop file explorer with live search, in-app previews (photos, video, music, PDFs, code) and safe delete to the Recycle Bin. Packaged with PyInstaller; 31 end-to-end UI checks.",
    href: "https://github.com/shreya28/lumen-file-explorer",
  },
  {
    name: "CCTV Camera Switcher",
    category: "Interactive Simulator",
    description:
      "A web simulator of an 8:1 multiplexer as a CCTV system, with an animated SVG circuit and Canvas feeds. A self-test checks all 2,048 input combinations.",
  },
  {
    name: "Matrix Calculator",
    category: "Web Tool",
    description: "A matrix multiplication calculator that runs in the browser.",
    href: "https://shreya28.github.io/matrix-multiplication-calculator",
  },
  {
    name: "French Learning App",
    category: "C++ / OOP",
    description: "A French learning app written in C++ using object-oriented design.",
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Programming", items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "React Native", "Flutter", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "SVG", "Canvas API"] },
  { category: "Backend", items: ["Node.js", "FastAPI", "Flask", "REST APIs", "Prisma", "Razorpay"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"] },
  {
    category: "AI / Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning (PyTorch, TensorFlow)",
      "Reinforcement Learning (Stable-Baselines3, RLlib, OpenAI Gym)",
      "GANs",
      "Diffusion Models",
      "LLMs",
      "NLP",
      "RAG",
      "Prompt Engineering",
    ],
  },
  { category: "Geospatial & Simulation", items: ["GeoPandas", "QGIS", "OpenStreetMap", "GDAL", "SUMO", "NetworkX"] },
  { category: "Dashboards & APIs", items: ["Streamlit", "Dash", "Google Maps API", "OpenWeatherMap API"] },
  { category: "Cloud & Tools", items: ["AWS", "Docker", "Kubernetes", "Git", "GitHub", "Postman", "VS Code", "Figma", "Linux"] },
  { category: "Core CS", items: ["OOP", "Data Structures & Algorithms", "Operating Systems", "DBMS"] },
];

export const research = {
  title: "SmartRoute AI",
  subtitle: "Reinforcement Learning and Generative Path Optimization for Autonomous Navigation Systems",
  program: "SRM Undergraduate Research Opportunities Program (UROP)",
  supervisor: "Dr. Subash R., Associate Professor",
  /** Accurate status — the paper is not published. */
  status: "IEEE journal paper — work in progress",
  overview:
    "SmartRoute AI studies how an autonomous agent can keep choosing good routes when the road network changes underneath it.",
  problem:
    "Autonomous vehicles, drones and delivery robots need routes that adapt in real time to changing traffic and disruptions, rather than plans computed once and followed blindly.",
  motivation:
    "Routing policies are usually trained and tested on a narrow set of traffic conditions. Generating varied, realistic scenarios gives a learning agent far more of the situations it will meet in deployment.",
  methodology: [
    {
      name: "Reinforcement learning",
      body: "A MaskablePPO agent learns routing decisions, with action masking keeping it to valid moves on the road graph.",
    },
    {
      name: "Generative scenario modelling",
      body: "GANs and diffusion models generate traffic scenarios to train and stress-test the agent, alongside live geospatial inputs: traffic, terrain, weather, closures and energy.",
    },
    {
      name: "Autonomous navigation",
      body: "Rewards balance time, energy and safety. Simulated on SUMO over OpenStreetMap road networks, with a dashboard comparing optimised and conventional routes.",
    },
    {
      name: "Experimental evaluation",
      body: "In progress — routing behaviour is being evaluated under dynamic disruptions in simulation. Results will be reported with the paper.",
    },
  ],
  pipeline: [
    "Historical Traffic Data",
    "Generative Scenario Engine",
    "Reinforcement Learning Agent",
    "Dynamic Route Optimization",
    "Performance Evaluation",
  ],
  methods: ["Reinforcement Learning", "MaskablePPO", "Stable-Baselines3", "RLlib", "PyTorch", "GANs", "Diffusion Models", "SUMO", "OpenStreetMap", "GeoPandas", "GDAL", "NetworkX", "PostGIS", "Streamlit"],
};

export type Achievement = { event: string; result: string; organizer?: string; note?: string; kind: "competition" | "participation" | "learning" };

export const achievements: Achievement[] = [
  { event: "The Big Code 2026", organizer: "Google India", result: "Qualified · Round 2", kind: "competition" },
  { event: "Adobe University Hackathon 2026", organizer: "Adobe", result: "Qualified · Round 2", kind: "competition" },
  {
    event: "Naukri Campus Young Turks 2026",
    organizer: "HCLTech × Naukri Campus",
    result: "Qualified · Round 2",
    note: "98.06 percentile and All India Rank 7,774 in the Round 1 aptitude test; Round 2 (top 30,000) in the Coding, Data Science & AI track. Certificate of Merit.",
    kind: "competition",
  },
  { event: "Capgemini Brand Quest 2026", organizer: "Capgemini India", result: "Advanced · Level 2", note: "Campus-to-corporate programme.", kind: "competition" },
  { event: "Smart India Hackathon 2026", organizer: "MoE's Innovation Cell & AICTE", result: "Participation", kind: "participation" },
  { event: "EDGE NOVA '26 Hackathon", organizer: "CINTEL & SRMIST ACM SIGAI", result: "Participation", note: "24-hour national hackathon.", kind: "participation" },
  { event: "Doomsday Hackathon '26", organizer: "ACM SIGCHI SRM", result: "Participation", note: "24-hour fintech hackathon, team of 4.", kind: "participation" },
  { event: "Hybrid Hack", organizer: "SRMIST", result: "Participation", note: "With Team Aarush.", kind: "participation" },
  { event: "Meta Front-End Developer Course", organizer: "Meta", result: "Course", kind: "learning" },
  {
    event: "Trinity College London music grades",
    organizer: "Trinity College London",
    result: "Distinction",
    note: "Electronic Keyboard Grades 1 and 3, and Guitar Grade 1 — all with Distinction.",
    kind: "learning",
  },
];

export type Certification = { name: string; issuer: string; date: string; href?: string };

export const certifications: Certification[] = [
  { name: "Basics of Operating System", issuer: "Udemy", date: "Dec 2026", href: "https://ude.my/UC-c092bc8d-484d-42f7-90d4-bc0bc0d51454" },
  {
    name: "AWS Academy Graduate — Generative AI Foundations",
    issuer: "Amazon Web Services",
    date: "Nov 2026",
    href: "https://www.credly.com/badges/bcd2d17b-a087-4e5d-96d9-11e0e86b7775",
  },
  {
    name: "Gemini Agent Ready (GEAR) badge",
    issuer: "Google Developers",
    date: "Nov 2026",
    href: "https://me.developers.google.com/badges/community/gear?u=115507608336741906739",
  },
  {
    name: "Get Certified '26 Special Edition badge (application)",
    issuer: "Google Developers",
    date: "Nov 2026",
    href: "https://me.developers.google.com/badges/community/get-certified-26-special-edition",
  },
  { name: "Fundamentals of Docker & Kubernetes; The FDE Playbook: Build & Deploy AI", issuer: "Scaler Masterclasses", date: "Oct 2026" },
  { name: "Databases & SQL Master Series", issuer: "SQL vs NoSQL, queries, joins, advanced objects, optimisation", date: "Sep 2026" },
  { name: "How Hackers Break Web Applications; Security Beyond the Frontend series", issuer: "Web security", date: "2026" },
  { name: "Introduction to Front-End Development — HTML and CSS", issuer: "Coursera", date: "Jul 2026" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Currently pursuing" },
];

export type Activity = { role: string; organization: string; period?: string; detail?: string };

export const leadership: Activity[] = [
  {
    role: "Corporate Domain Member",
    organization: "PLACFVs — SRMIST Placement Student Team",
    period: "Oct 2026 — Present",
    detail: "Supports corporate engagement, industry connections and campus recruitment with the Placement Cell.",
  },
  {
    role: "AI/ML Developer, R&D Team",
    organization: "SRMIST KTR ACM SIGKDD Student Chapter, DSBS Dept.",
    period: "Oct 2026 — Present",
    detail: "Explores new ideas and methods in machine learning and deep learning.",
  },
  {
    role: "Autonomous Systems Engineer",
    organization: "4ZE Racing",
    period: "Sep 2026 — Oct 2026",
    detail: "Autonomous systems for an electric Formula Student car: perception, localisation, planning and control.",
  },
  { role: "Technical Domain Member", organization: "L'Atelier Français (French language club), SRMIST", period: "Mar 2026 — Present" },
  { role: "Technical Domain Member", organization: "Futurix Association" },
  { role: "Member", organization: "AWS Student Builder Group, SRMIST" },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
