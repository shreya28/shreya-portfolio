/**
 * Copy specific to the Pastel design mode ("Mochi's World"). Facts (roles,
 * dates, projects, research) still come from content/site.ts; this file only
 * holds the words, jokes and groupings from Shreya's brief.
 */
import type { Mood } from "@/components/pastel/Bunny";

export const pastel = {
  greeting: "Hey, I'm Shreya!",
  tagline: "7 internships in, building AI that actually ships.",
  description:
    "Computer Science undergraduate exploring AI, intelligent systems, full-stack engineering and the exciting intersection of technology and creativity.",
  roles: ["AI/ML Enthusiast", "Software Developer", "Full-Stack Engineer", "Researcher"],
  contactHeadline: "Have an idea? Let's build it!",
  contactIntro: "Always excited to meet people, collaborate on interesting ideas and create things that make a difference.",
  footer: "Designed with curiosity, built with code and supervised by Mochi.",
};

/** Skills exactly as grouped in the brief. */
export const pastelSkills: { category: string; tint: string; items: string[] }[] = [
  { category: "Programming", tint: "var(--pink)", items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"] },
  {
    category: "Frontend",
    tint: "var(--blue)",
    items: ["React", "Next.js", "React Native", "Flutter", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "SVG"],
  },
  { category: "Backend", tint: "var(--mint)", items: ["Node.js", "FastAPI", "Flask", "REST APIs", "Prisma", "Razorpay"] },
  { category: "Databases", tint: "var(--lemon)", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Neon"] },
  { category: "Cloud & Tools", tint: "var(--peach)", items: ["AWS", "Docker", "Kubernetes", "Git", "GitHub", "Postman", "Figma"] },
  {
    category: "AI / ML",
    tint: "var(--lavender)",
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
      "Generative AI",
      "LLMs",
      "NLP",
      "RAG",
    ],
  },
  { category: "Core CS", tint: "var(--pink)", items: ["OOP", "DSA", "Operating Systems", "DBMS"] },
  {
    category: "Geospatial & Simulation",
    tint: "var(--mint)",
    items: ["GeoPandas", "QGIS", "OpenStreetMap", "GDAL", "SUMO", "NetworkX"],
  },
  { category: "Dashboards & APIs", tint: "var(--blue)", items: ["Streamlit", "Dash", "Google Maps API", "OpenWeatherMap API"] },
];

/** One-line, factual "what is it" for each skill tooltip. Where she used it comes from site data. */
export const skillBlurbs: Record<string, string> = {
  C: "Systems language — memory, pointers, the metal.",
  "C++": "C with classes, STL and speed.",
  Java: "Object-oriented workhorse; DSA practice.",
  Python: "ML, research code and APIs.",
  JavaScript: "The language of the web.",
  TypeScript: "JavaScript with types that catch bugs early.",
  React: "Component-based UI library.",
  "Next.js": "React framework with routing, APIs and server rendering.",
  HTML: "Structure and semantics of web pages.",
  CSS: "Layout, styling and animation.",
  "Tailwind CSS": "Utility-first styling.",
  "Node.js": "JavaScript on the server.",
  FastAPI: "Fast, typed Python web APIs.",
  "REST APIs": "Designing and integrating HTTP APIs.",
  PostgreSQL: "Relational database (with PostGIS for maps).",
  MySQL: "Relational database.",
  Prisma: "Type-safe ORM for Node.js.",
  Neon: "Serverless Postgres.",
  "Machine Learning": "Models that learn patterns from data.",
  "Deep Learning": "Neural networks for perception and generation.",
  "Generative AI": "GANs, diffusion and LLMs that create content.",
  LLMs: "Prompting, RAG, tool calling and evals.",
  "Reinforcement Learning": "Agents that learn by trial and reward.",
  Git: "Version control.",
  GitHub: "Code hosting and collaboration.",
  Docker: "Containers for reproducible environments.",
  Postman: "Testing and documenting APIs.",
  "React Native": "React for native mobile apps.",
  Flutter: "Google's toolkit for cross-platform apps.",
  Bootstrap: "CSS framework for responsive layouts.",
  SVG: "Vector graphics and animation for the web.",
  Flask: "Lightweight Python web framework.",
  Razorpay: "Payments integration for Indian apps.",
  SQLite: "Small, file-based SQL database.",
  MongoDB: "Document (NoSQL) database.",
  AWS: "Amazon's cloud platform.",
  Kubernetes: "Running containers at scale (fundamentals).",
  Figma: "Design and prototyping.",
  PyTorch: "Deep learning framework.",
  TensorFlow: "Deep learning framework.",
  "Stable-Baselines3": "Reliable RL algorithm implementations in PyTorch.",
  RLlib: "Scalable reinforcement learning library.",
  GANs: "Generator vs discriminator networks that create data.",
  "Diffusion Models": "Generate data by learning to remove noise.",
  NLP: "Making sense of human language.",
  RAG: "Grounding LLM answers in retrieved documents.",
  OOP: "Object-oriented programming.",
  DSA: "Data structures and algorithms.",
  "Operating Systems": "Processes, memory, scheduling and files.",
  DBMS: "Joins, normalisation and query optimisation.",
  GeoPandas: "Geospatial data in Python.",
  QGIS: "Desktop GIS for maps and spatial analysis.",
  OpenStreetMap: "Open map data of the world's roads.",
  GDAL: "Library for reading and converting geodata.",
  SUMO: "Open-source traffic simulator.",
  NetworkX: "Graphs and network algorithms in Python.",
  Streamlit: "Quick Python data apps and dashboards.",
  Dash: "Plotly's framework for analytic dashboards.",
  "Google Maps API": "Maps, places and routes from Google.",
  "OpenWeatherMap API": "Live weather data.",
};

export type MochiLine = { text: string; mood?: Mood };

/** Picks one line at random, so repeat visits don't hear the same joke. */
export function pick(line: MochiLine | MochiLine[]): MochiLine {
  return Array.isArray(line) ? line[Math.floor(Math.random() * line.length)] : line;
}

/** What Mochi says when each section comes into view (once per visit, one variant picked at random). */
export const guideLines: Record<string, MochiLine[]> = {
  home: [
    { text: "Hiii! I'm Mochi, your tour guide. Keep your paws inside the website at all times. ♡", mood: "excited" },
    { text: "Oh! A visitor! Quick, everyone act natural. *hides carrot*", mood: "surprised" },
    { text: "Welcome to Mochi's World! Population: me, and now you. ♡", mood: "excited" },
  ],
  about: [
    { text: "A 9.88 CGPA. I tried studying once. I fell asleep on the textbook. It was very comfy.", mood: "laughing" },
    { text: "Here's Shreya! Smart, kind, and she lets me live on her website rent-free.", mood: "happy" },
    { text: "9.88 out of 10! I'd give her the other 0.12 if I could. I can't. I'm a bunny.", mood: "excited" },
  ],
  experience: [
    { text: "Internship time! She's had more job titles than I've had carrots this week. That's a lot.", mood: "excited" },
    { text: "Real teams, real deadlines, real code. I supervised. Emotionally.", mood: "happy" },
    { text: "Startups, research labs, Google Gemini… she's basically collecting internships like Pokémon.", mood: "excited" },
  ],
  projects: [
    { text: "The projects! Click one. Go on. I've been waiting all day for this. ♡", mood: "excited" },
    { text: "Every project here was built with code, coffee and one dramatic bug at 2 AM.", mood: "laughing" },
    { text: "My favourite part of the tour. Don't tell the other sections.", mood: "excited" },
  ],
  research: [
    { text: "She teaches AI to find better routes. I still get lost between Home and About.", mood: "laughing" },
    { text: "Research zone. Please lower your voice, the neurons are training.", mood: "thinking" },
    { text: "Reinforcement learning! Like training a puppy, but the puppy is an algorithm. Good algorithm!", mood: "excited" },
  ],
  skills: [
    { text: "So many skills! Hover one and I'll explain it. I'm basically a tiny fluffy dictionary.", mood: "happy" },
    { text: "She knows Python, React, PyTorch… I know how to wiggle my nose. We each have our gifts.", mood: "laughing" },
    { text: "Her stack is taller than me. Admittedly, that isn't hard.", mood: "laughing" },
  ],
  achievements: [
    { text: "Shiny achievements! Flip one. I dare you. I double-dog-bunny dare you.", mood: "excited" },
    { text: "The trophy shelf! I polished these myself. With my ears.", mood: "happy" },
  ],
  contact: [
    { text: "End of the tour! Say hi to Shreya. She replies faster than I hop. ♡", mood: "excited" },
    { text: "You made it to the end! Here's an imaginary sticker. ⭐ Now go send her a message!", mood: "excited" },
    { text: "Hiring? Collaborating? Just saying hi? All very good reasons. ♡", mood: "happy" },
  ],
};

/** Reactions to things the visitor does. Lists are picked in order, so they never repeat back-to-back. */
export const reactions = {
  poke: [
    { text: "HELLOOO! You found me! ♡", mood: "excited" },
    { text: "Hehe, that tickles!", mood: "laughing" },
    { text: "Boop received. Boop returned. *boop*", mood: "happy" },
    { text: "You're very good at clicking. Shreya's very good at coding. Great team.", mood: "laughing" },
    { text: "Okay, enough about me. Let's talk about Shreya!", mood: "happy" },
  ],
  pokedTooMuch: { text: "Okay, OKAY. I'm awake. I bruise like a peach, you know. 🍑", mood: "surprised" },
  celebrate: [
    { text: "Ooh, shiny! Another milestone unlocked!", mood: "excited" },
    { text: "Confetti budget: exceeded. Worth it.", mood: "laughing" },
    { text: "She's collecting these faster than I collect carrots.", mood: "excited" },
  ],
  projectOpen: [
    { text: "That project took serious brainpower. Mine is currently buffering.", mood: "thinking" },
    { text: "Ooh, the engineering bits. Put on your thinking ears.", mood: "thinking" },
    { text: "Great pick! I'd have picked it too. I pick everything. I'm very supportive.", mood: "excited" },
  ],
  resume: { text: "Recruiter detected! *straightens bow* Please enjoy the resume responsibly.", mood: "surprised" },
  proOn: { text: "Recruiter detected. Activating professional mode. *straightens bow*", mood: "happy" },
  proOff: { text: "Fun mode restored. The confetti union thanks you.", mood: "excited" },
  copied: { text: "Copied! Go say hi. She doesn't bite. I might. Gently.", mood: "laughing" },
  wakeUp: [
    { text: "I wasn't sleeping. I was… indexing.", mood: "surprised" },
    { text: "Huh? Oh! Yes! I was definitely awake. Totally. *yawn*", mood: "surprised" },
    { text: "You're back! I dreamt about carrots. And a 10/10 CGPA. Mostly carrots.", mood: "laughing" },
  ],
  speedy: { text: "Whoa, speed reader! Slow down, the good stuff is in the middle! 💨", mood: "surprised" },
  returning: { text: "You're back! I knew you'd miss me. ♡", mood: "excited" },
  night: { text: "Up late? Same. Bunnies are crepuscular. Look it up. 🌙", mood: "sleepy" },
  /** Little things she says on her own while you read. */
  chatter: [
    { text: "Fun fact: I'm 40% fluff, 60% JavaScript.", mood: "laughing" },
    { text: "Psst… you can ask me anything about Shreya. I know ALL the gossip. (It's mostly about her CGPA.)", mood: "happy" },
    { text: "*hums the Windows startup sound*", mood: "happy" },
    { text: "Is it snack time? It feels like snack time. 🥕", mood: "thinking" },
    { text: "If you click me, I'll answer questions. If you don't, I'll just stand here looking cute. Your call.", mood: "happy" },
    { text: "I asked Shreya for a raise. She gave me a CSS animation. Fair, honestly.", mood: "laughing" },
    { text: "Tip: try asking me \"open her resume\". I can drive the page! Vroom vroom.", mood: "excited" },
    { text: "*stretches ears* Okay, I'm ready for more questions. Any time now. ♡", mood: "happy" },
    { text: "I've read this whole website 4,000 times. Still my favourite.", mood: "excited" },
  ],
  hover: [
    { text: "Oh hi! Are you going to click me? You should click me. ♡", mood: "excited" },
    { text: "*pretends not to notice the cursor* …", mood: "happy" },
    { text: "Hovering, I see. Bold strategy.", mood: "laughing" },
  ],
  cgpa: [
    { text: "9.88! I tried to count that high once. I needed a nap after.", mood: "laughing" },
    { text: "That number is very shiny. I'm not allowed to lick it.", mood: "excited" },
  ],
  internships: [
    { text: "All real internships! Click it to see what she did at each one.", mood: "excited" },
    { text: "That list keeps getting longer. I'm running out of paper. And paws.", mood: "laughing" },
  ],
  tech: [
    { text: "Ooh, she uses that one a lot!", mood: "excited" },
    { text: "That's one of her favourite tools. Mine is the nap.", mood: "laughing" },
  ],
  tabBack: [
    { text: "You came back! I kept your seat warm. ♡", mood: "excited" },
    { text: "Where'd you go?! I was about to say something really clever.", mood: "surprised" },
  ],
  copyText: { text: "Copying notes? Good idea. There will be a quiz. (There won't.)", mood: "laughing" },
} satisfies Record<string, MochiLine | MochiLine[]>;

export const chatStarters = [
  "Who is Shreya?",
  "Show me her best projects.",
  "Tell me about SmartRoute AI.",
  "What technologies does she work with?",
  "What research is she doing?",
  "What internships has she completed?",
  "Is she interested in software engineering roles?",
  "Open her resume.",
  "Take me to her research.",
  "Where can I find her GitHub?",
  "Why should I consider her for my team?",
];

/** Extra achievement detail Shreya supplied. */
export const achievementExtras: Record<string, string> = {};

/** Order puts CGPA (About) and internships (Experience) first, as Shreya asked. */
export const pastelNav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

/** Pastel identity per project (by id from content/site.ts). */
export const projectTints: Record<string, { bg: string; ink: string; label: string }> = {
  foodverse: { bg: "#FFD9B8", ink: "#A04A12", label: "Agentic AI · Live" },
  smartroute: { bg: "#BDE6FF", ink: "#2C6494", label: "Research · Featured" },
  careerflow: { bg: "#DCCBFF", ink: "#5E43A8", label: "Live product" },
  bondly: { bg: "#FFB8D2", ink: "#A43868", label: "Android" },
  industrialtwin: { bg: "#FFF0A8", ink: "#86640A", label: "Industrial AI" },
  "diet-planner": { bg: "#BCEFD9", ink: "#24734D", label: "Full-stack" },
};

/** The brief's wording for some projects. */
export const projectOverrides: Record<string, { description?: string }> = {
  industrialtwin: {
    description: "A self-learning industrial digital twin for intelligent monitoring and optimisation, focused on data center cooling systems.",
  },
  smartroute: {
    description: "Reinforcement learning and generative path optimisation for autonomous navigation systems.",
  },
  careerflow: {
    description: "An AI-powered career platform with intelligent resume analysis and recommendations.",
  },
};
