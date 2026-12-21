import { achievements, education, experience, projects, research, site } from "@/content/site";
import { achievementExtras, pastelSkills, projectOverrides } from "@/content/pastel";

/**
 * Offline answers, used only when no AI provider is configured. They are
 * assembled from the same verified facts as the AI's knowledge, and the UI
 * labels them "offline", so nobody mistakes them for a live model.
 */
const has = (q: string, ...words: string[]) => words.some((w) => q.includes(w));

function project(q: string) {
  return projects.find((p) => has(q, p.name.toLowerCase(), p.id.replace("-", " "), p.id.split("-")[0]));
}

function describeProject(id: string) {
  const p = projects.find((x) => x.id === id)!;
  const parts = [`**${p.name}** — ${projectOverrides[p.id]?.description ?? p.description}`];
  if (p.approach) parts.push(`How it's built: ${p.approach}`);
  if (p.features?.length) parts.push(p.features.map((f) => `- ${f}`).join("\n"));
  if (p.stack?.length) parts.push(`Stack: ${p.stack.join(", ")}.`);
  if (!p.approach && !p.features?.length) parts.push("The deeper architecture isn't documented on the portfolio yet, so I won't make it up.");
  const links = [p.live && `Live demo: ${p.live}`, p.demo && `Demo video: ${p.demo}`, p.github && `Source: ${p.github}`].filter(Boolean);
  if (links.length) parts.push(links.join("\n"));
  return parts.join("\n\n");
}

function internships() {
  return experience.map((e) => `- **${e.role}**, ${e.organization}${e.period ? ` (${e.period})` : ""}`).join("\n");
}

export function offlineAnswer(question: string): string {
  const q = question.toLowerCase();
  const p = project(q);

  if (p) return describeProject(p.id);
  if (has(q, "who are you", "your name", "are you a", "are you an", "what are you"))
    return "I'm Mochi! Professional tour guide, part-time bunny, full-time fan of Shreya's work.";
  if (has(q, "research", "urop", "paper", "sumo", "reinforcement"))
    return `Her research is **${research.title}: ${research.subtitle}** (${research.program}, supervised by ${research.supervisor}).\n\n${research.problem}\n\nPipeline: ${research.pipeline.join(" → ")}.\n\nStatus: ${research.status}. No results are published yet, so I'm keeping my lips zipped on numbers.`;
  const cgpaQ = has(q, "cgpa", "gpa", "grade", "college", "university", "education", "srm", "degree", "study");
  const workQ = has(q, "intern", "experience", "work", "job", "role", "company", "accemberg", "studai", "genospark", "neuramorphix");
  if (cgpaQ && workQ)
    return `First, the headline: a **${education.cgpa}/${education.cgpaScale} CGPA** in ${education.degree} at ${education.institutionShort}.\n\nAnd the roles:\n\n${internships()}`;
  if (has(q, "intern", "experience", "work", "job", "role", "company", "accemberg", "studai", "genospark", "neuramorphix"))
    return `She's packed a lot in already:\n\n${internships()}\n\nScroll to Experience for what she built at each one.`;
  if (has(q, "cgpa", "gpa", "grade", "college", "university", "education", "srm", "degree", "study"))
    return `${education.degree} at ${education.institution}, graduating in ${education.graduation}, with a latest CGPA of **${education.cgpa}/${education.cgpaScale}**. Yes, really. I checked twice.`;
  if (has(q, "skill", "tech", "stack", "language", "framework", "tools"))
    return pastelSkills.map((s) => `- **${s.category}:** ${s.items.join(", ")}`).join("\n");
  if (has(q, "achiev", "hackathon", "award", "naukri", "adobe", "big code", "certif", "win"))
    return achievements
      .map((a) => `- ${a.event}: ${a.result}${achievementExtras[a.event] ? ` — ${achievementExtras[a.event]}` : a.note ? ` — ${a.note}` : ""}`)
      .join("\n");
  if (has(q, "github", "linkedin", "email", "contact", "reach", "resume", "cv", "hire", "connect"))
    return `- Email: ${site.email}\n- LinkedIn: ${site.linkedin}\n- GitHub: ${site.github}\n- Resume: the download button in the top-right corner.`;
  if (has(q, "project", "built", "build", "best", "portfolio"))
    return `Her featured builds:\n\n${projects.map((x) => `- **${x.name}** — ${projectOverrides[x.id]?.description ?? x.description}`).join("\n")}\n\nAsk me about any one by name.`;
  if (has(q, "why", "team", "consider", "software engineer", "interested", "open", "available"))
    return `She's ${site.availability.toLowerCase()}. The short pitch: a **${education.cgpa}/10 CGPA** at SRMIST, ${experience.length} roles across AI/ML, full-stack and research, a live product (CareerFlow AI), and an RL research project headed for an IEEE journal. For role specifics, email ${site.email}.`;
  if (has(q, "who", "shreya", "about", "yourself", "introduce"))
    return `${site.intro}\n\nShe's a ${education.degree} student at ${education.institution} with a **${education.cgpa}/10 CGPA**, and has already worked across AI/ML, full-stack and research roles.`;
  if (has(q, "mochi", "you ", "bunny", "who are you"))
    return "I'm Mochi! Professional tour guide, part-time bunny, full-time fan of Shreya's work.";
  return `Hmm, that's not in my notes. I can tell you about her projects, internships, research, skills or how to reach her — or email her at ${site.email}.`;
}
