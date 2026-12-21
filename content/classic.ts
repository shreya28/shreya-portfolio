/**
 * Single source of truth for all portfolio content.
 *
 * RULE: only verified facts live here (source: Shreya's resume + the brief).
 * Optional fields left empty are simply not rendered — the UI never shows
 * placeholder text.
 *
 * Fields marked `DRAFT` are voice/framing copy written for the layout;
 * Shreya should read and confirm or rewrite them before going live.
 */

export type Link = { label: string; href: string };

export const site = {
  name: "Shreya Sudhakar",
  /** Public URL once deployed, e.g. "https://shreyasudhakar.dev" — used for SEO metadata. */
  url: "",
  role: "AI/ML Engineer · Full-Stack Developer · Builder",
  headline: "Engineering Intelligent Systems. Building What Matters.",
  intro:
    "I build intelligent applications and scalable software experiences at the intersection of Artificial Intelligence, Machine Learning, and Software Engineering.",
  contactHeadline: "Let's build something extraordinary.",
  contactIntro: "Whether it's a role, a collaboration, or an idea worth building — I'd love to hear about it.",
  availability: "Open to software engineering internships",

  email: "shreya.sudhakar10@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreya-sudhakar-61120a3b0/",
  github: "https://github.com/shreya28",
  /** PDF lives at /public/resume.pdf — resume buttons appear only when it exists. */
  resumeFile: "resume.pdf",
};

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  institution: "SRM Institute of Science and Technology, Kattankulathur",
  institutionShort: "SRMIST",
  years: "2025 – 2029",
  cgpa: "9.88",
  cgpaScale: "10",
};

export const about = {
  // DRAFT
  statement: ["I work where", "models", "meet", "products", "— turning machine learning into software people can rely on."],
  paragraphs: [
    "I'm Shreya, a B.Tech Computer Science and Engineering student at SRMIST, Kattankulathur. I'm currently an AI/ML Engineer Intern at StudAI One, and I research reinforcement learning for route optimization through SRM's Undergraduate Research Opportunities Program.",
    // DRAFT
    "I'm drawn to problems where the model is only half the work — where data, systems, interfaces and reliability decide whether an intelligent product is actually useful.",
  ],
  interests: [
    "LLM applications & RAG",
    "Reinforcement learning",
    "Generative models",
    "Full-stack development",
    "Research & innovation",
  ],
  facts: [
    ["Degree", "B.Tech, Computer Science and Engineering · 2025 – 2029"],
    ["Institution", "SRM Institute of Science and Technology, Kattankulathur"],
    ["Research", "UROP — SmartRoute AI"],
    ["Student teams", "PLACFVs (SRMIST Placement Student Team) · ACM SIGKDD R&D · 4ZE Racing"],
    ["Languages", "English, Tamil, Hindi, French, Japanese, Korean, Sanskrit"],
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
    organization: "Genospark",
    role: "Full-Stack Developer Intern",
    period: "Aug 2026 — Nov 2026",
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
      "Helped develop, test and improve AI/ML models for a privacy-first, non-diagnostic health AI platform that generates explainable insights.",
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
];

export type ProjectVisual = "bondly" | "career" | "route" | "session" | "zolra" | "twin" | "diet" | "food";

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  focus: string[];
  /** Hex accent used for this project's visual identity. */
  accent: string;
  visual: ProjectVisual;
  stack?: string[];
  highlights?: string[];
  github?: string;
  live?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "foodverse",
    name: "FoodVerse",
    category: "Agentic AI",
    description:
      "An agentic AI food companion for college students that plans what to eat around budget, taste, nutrition and what is open nearby.",
    focus: ["Agentic AI", "RAG", "Machine Learning", "Full-Stack"],
    accent: "#FF8A3D",
    visual: "food",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL (Neon)", "Gemini API", "Groq", "scikit-learn", "Vercel"],
    highlights: [
      "Eight specialised agents (taste profile, budget, discovery, live menus, availability, nutrition, last-call deals, experience planning) run by an orchestrator per request.",
      "Hybrid RAG: keyword search plus 768-dimension Gemini embeddings, merged with reciprocal rank fusion.",
      "scikit-learn models: a hybrid recommender, a HistGradientBoosting demand forecast and a budget forecast feeding one ranking score.",
      "FastAPI back end, Next.js front end, PostgreSQL on Neon, deployed on Vercel.",
    ],
    live: "https://foodverse-beige-mu.vercel.app",
    demo: "https://drive.google.com/file/d/1OXxKPxntMSLTXQZwSzvcGtdnQZwgH1JC/view?usp=sharing",
  },
  {
    id: "bondly",
    name: "BONDLY",
    category: "Consumer AI",
    description: "An AI-powered platform for personal relationships, memories, and celebrations.",
    focus: ["Generative AI", "Relationships", "Memories", "Celebrations"],
    accent: "#FF7A9A",
    visual: "bondly",
  },
  {
    id: "careerflow",
    name: "CareerFlow AI",
    category: "Full-Stack AI",
    description:
      "A full-stack platform to track internship and job applications and interviews, analyse resumes, and plan career goals from one dashboard.",
    focus: ["Full-Stack", "Generative AI", "Analytics"],
    accent: "#8FB0FF",
    visual: "career",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL (Neon)", "Prisma", "Gemini API", "Better Auth", "Vercel"],
    highlights: [
      "Unified dashboard with analytics on application activity and progress.",
      "AI resume analyser on the Gemini API that scores resumes, checks ATS compatibility and suggests fixes.",
      "Career roadmap module for goals, skills and milestones.",
      "Backend on Next.js API routes and Prisma with PostgreSQL; authentication with Better Auth; deployed on Vercel.",
    ],
    live: "https://careerflow-ai-alpha.vercel.app",
    github: "https://github.com/shreya28/careerflow-ai",
  },
  {
    id: "smartroute",
    name: "SmartRoute AI",
    category: "Research",
    description:
      "Reinforcement learning and generative AI for real-time path planning of autonomous vehicles, drones and delivery robots.",
    focus: ["Reinforcement Learning", "GANs & Diffusion", "SUMO", "OpenStreetMap"],
    accent: "#4FD8FF",
    visual: "route",
  },
  {
    id: "session-risk-copilot",
    name: "Session Risk Copilot",
    category: "AI Security",
    description:
      "An AI layer for post-login session security that scores session events and decides whether to allow, require MFA, or block.",
    focus: ["LLM agents", "RAG", "Security"],
    accent: "#E879F9",
    visual: "session",
    stack: ["Python", "FastAPI", "Streamlit", "LLM API", "RAG"],
    highlights: [
      "Tested on five simulated scenarios, including account takeover, session hijack, impossible travel and mass data export.",
      "Tool-calling LLM agent with four tools that investigates flagged sessions.",
      "RAG over security playbooks with prompt-engineered JSON outputs.",
      "Privacy and safety by design: identifiers hashed before any LLM call, rule-based decisions with the LLM limited to explanations, and an offline fallback.",
    ],
    github: "https://github.com/shreya28/session-risk-copilot",
  },
  {
    id: "zolra",
    name: "Zolra",
    category: "Security",
    description: "AI-powered cybersecurity and automation.",
    focus: ["Artificial Intelligence", "Cybersecurity", "Automation"],
    accent: "#9C8CFF",
    visual: "zolra",
  },
  {
    id: "industrialtwin",
    name: "IndustrialTwin AI",
    category: "Industrial AI",
    description: "Industrial AI with a focus on anomaly detection.",
    focus: ["Industrial AI", "Anomaly Detection", "Digital Twin"],
    accent: "#FFB454",
    visual: "twin",
  },
  {
    id: "diet-planner",
    name: "Diet Planner",
    category: "Full-Stack",
    description:
      "A full-stack app that calculates BMI and daily calorie needs from a user's profile and logs meals with calories and protein.",
    focus: ["Full-Stack", "Health", "C++ OOP"],
    accent: "#7BE495",
    visual: "diet",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "SQLite", "C++"],
    highlights: [
      "Calculates BMI and daily calorie needs from age, height, weight, goal and activity level.",
      "Meal logging with calories and protein.",
      "A companion C++ version built with object-oriented programming.",
    ],
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "SQL"] },
  {
    category: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
      "TensorFlow",
      "Reinforcement Learning",
      "Stable-Baselines3",
      "RLlib",
      "GANs",
      "Diffusion Models",
      "LLMs",
      "RAG",
      "NLP",
      "Prompt Engineering",
    ],
  },
  { category: "Frontend", items: ["React", "Next.js", "React Native", "Flutter", "HTML", "CSS", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js", "FastAPI", "Flask", "Prisma", "Streamlit"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis"] },
  { category: "Geospatial & Simulation", items: ["SUMO", "OpenStreetMap", "NetworkX", "GeoPandas", "QGIS", "GDAL"] },
  { category: "Tools & Cloud", items: ["Git", "GitHub", "Docker", "Kubernetes", "AWS", "Postman", "Figma"] },
];

export const research = {
  title: "SmartRoute AI",
  subtitle: "Reinforcement Learning and Generative Path Optimization",
  program: "SRM Undergraduate Research Opportunities Program (UROP)",
  supervisor: "Dr. Subash R., Associate Professor",
  status: "Paper in preparation for a Q1-indexed IEEE journal",
  problem:
    "Autonomous vehicles, drones and delivery robots need routes that adapt in real time to changing traffic. SmartRoute AI builds a reinforcement-learning and generative-AI system for real-time path planning.",
  approach:
    "Train a reinforcement-learning agent on traffic simulated with GANs and diffusion models, and prototype the system on SUMO and OpenStreetMap with a route dashboard.",
  objectives: [
    "Real-time path planning for autonomous vehicles, drones and delivery robots.",
    "Train the RL agent on GAN- and diffusion-simulated traffic.",
    "Prototype on SUMO and OpenStreetMap, with a dashboard to visualise routes.",
  ],
  methods: ["Reinforcement Learning", "GANs", "Diffusion Models", "SUMO", "OpenStreetMap"],
};

export type Achievement = { event: string; stage: string; organizer?: string; note?: string };

export const achievements: Achievement[] = [
  {
    event: "Naukri Campus Young Turks 2026",
    organizer: "HCLTech presents",
    stage: "Round 2",
    note: "Certificate of Merit — 98.06 percentile, All India Rank 7,774 in Round 1; advanced to Round 2 in the Coding, Data Science & AI track.",
  },
  { event: "The Big Code 2026", organizer: "Google India", stage: "Round 2", note: "Advanced to Round 2 of the national-level competition." },
  {
    event: "All-India Adobe University Hackathon 2026",
    organizer: "Adobe",
    stage: "Round 2",
    note: "Advanced to Round 2 of the national-level hackathon.",
  },
];

/** Smaller list under the headline achievements. */
export const otherAchievements: { name: string; detail: string }[] = [
  { name: "Capgemini Brand Quest 2026", detail: "Advanced to Level 2" },
  { name: "Smart India Hackathon 2026", detail: "Participant" },
  { name: "EDGE NOVA '26", detail: "24-hour national hackathon · Participant" },
  { name: "Doomsday Hackathon '26", detail: "24-hour hackathon, Fintech · Participant" },
  { name: "Hybrid Hack, SRMIST", detail: "Participant" },
];

export const certifications: { name: string; issuer?: string; year?: string }[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "In progress" },
  { name: "Advanced Generative AI Internship", issuer: "BSERC, New Delhi", year: "2026" },
  { name: "Google Student Ambassador — Gemini AI Trials", issuer: "Communique Marketing Solutions", year: "2026" },
  { name: "AI & ML in Electronic Cooling", issuer: "Summer internship programme", year: "2026" },
  { name: "Fundamentals of Docker & Kubernetes · The FDE Playbook", issuer: "Scaler Masterclasses", year: "Oct 2026" },
  { name: "Databases & SQL Master Series", year: "Sep 2026" },
  { name: "How Hackers Break Web Applications", year: "Sep 2026" },
  { name: "Introduction to Front-End Development — HTML and CSS", issuer: "Coursera", year: "Jul 2026" },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
