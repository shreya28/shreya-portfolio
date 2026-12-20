import { projects, site } from "@/content/site";

/**
 * Mochi's agent actions: the only things she can do on the page.
 *
 * Safety model: every action is on this allowlist, every argument is an enum
 * of known values, and actions only change what the visitor sees (scroll,
 * open a card or the resume, toggle pro mode, offer a link button). Mochi can
 * never submit forms, send messages, or navigate away by herself: links are
 * shown as buttons the visitor chooses to click. The server validates the
 * model's tool calls, and the browser validates again before running them.
 */

export const SECTIONS = ["home", "about", "experience", "projects", "research", "skills", "achievements", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

export const LINKS = ["github", "linkedin", "email", "resume"] as const;
export type LinkId = (typeof LINKS)[number];

export const PROJECT_IDS = projects.map((p) => p.id);

export type MochiAction =
  | { type: "scroll_to_section"; section: SectionId }
  | { type: "open_project"; project: string }
  | { type: "open_resume" }
  | { type: "set_pro_mode"; on: boolean }
  | { type: "show_link"; link: LinkId };

/** Most actions a single reply may carry. */
export const MAX_ACTIONS = 3;

/** Marks an action inside the streamed reply: \u001eA{json}\u001e. Never shown to the visitor. */
export const ACTION_START = "\u001eA";
export const ACTION_END = "\u001e";

export function encodeAction(a: MochiAction) {
  return `${ACTION_START}${JSON.stringify(a)}${ACTION_END}`;
}

/** Splits a streamed reply into visible text and the (validated) actions inside it. */
export function decodeReply(raw: string): { text: string; actions: MochiAction[] } {
  const actions: MochiAction[] = [];
  const text = raw.replace(/\u001eA(\{[^\u001e]*\})\u001e/g, (_, json: string) => {
    try {
      const parsed = JSON.parse(json) as { type?: string } & Record<string, unknown>;
      const a = validateAction(parsed.type ?? "", parsed);
      if (a && actions.length < MAX_ACTIONS) actions.push(a);
    } catch {}
    return "";
  });
  // Hide a half-received marker at the end of the stream.
  const cut = text.indexOf("\u001e");
  return { text: (cut >= 0 ? text.slice(0, cut) : text).trim(), actions };
}

/** Returns a safe action, or null if the name or any argument isn't on the allowlist. */
export function validateAction(name: string, args: Record<string, unknown> | null | undefined): MochiAction | null {
  const a = args ?? {};
  switch (name) {
    case "scroll_to_section":
      return SECTIONS.includes(a.section as SectionId) ? { type: name, section: a.section as SectionId } : null;
    case "open_project":
      return PROJECT_IDS.includes(a.project as string) ? { type: name, project: a.project as string } : null;
    case "open_resume":
      return site.resumeFile ? { type: name } : null;
    case "set_pro_mode":
      return typeof a.on === "boolean" ? { type: name, on: a.on } : null;
    case "show_link":
      return LINKS.includes(a.link as LinkId) ? { type: name, link: a.link as LinkId } : null;
    default:
      return null;
  }
}

const sectionLabel: Record<SectionId, string> = {
  home: "the top",
  about: "About",
  experience: "Experience",
  projects: "Projects",
  research: "Research",
  skills: "Skills",
  achievements: "Achievements",
  contact: "Contact",
};

export const linkTarget: Record<LinkId, { label: string; href: string; download?: boolean }> = {
  github: { label: "GitHub", href: site.github },
  linkedin: { label: "LinkedIn", href: site.linkedin },
  email: { label: `Email ${site.email}`, href: `mailto:${site.email}` },
  resume: { label: "Download resume", href: `/${site.resumeFile}`, download: true },
};

/** Short label for the action chip under Mochi's reply. */
export function actionLabel(a: MochiAction): string {
  switch (a.type) {
    case "scroll_to_section":
      return `Go to ${sectionLabel[a.section]}`;
    case "open_project":
      return `Open ${projects.find((p) => p.id === a.project)?.name ?? "project"}`;
    case "open_resume":
      return "View resume";
    case "set_pro_mode":
      return a.on ? "Pro mode on" : "Pro mode off";
    case "show_link":
      return linkTarget[a.link].label;
  }
}

/** OpenAI-style tool definitions sent to the model. */
export const ACTION_TOOLS = [
  {
    type: "function",
    function: {
      name: "scroll_to_section",
      description: "Scroll the visitor's page to a section of Shreya's portfolio.",
      parameters: {
        type: "object",
        properties: { section: { type: "string", enum: [...SECTIONS] } },
        required: ["section"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "open_project",
      description: `Scroll to a featured project card and expand its details. Project ids: ${projects.map((p) => `${p.id} (${p.name})`).join(", ")}.`,
      parameters: {
        type: "object",
        properties: { project: { type: "string", enum: PROJECT_IDS } },
        required: ["project"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "open_resume",
      description: "Open Shreya's resume in a viewer on the page.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "set_pro_mode",
      description: "Turn the site's calm 'pro mode' (fewer animations, Mochi hidden from the page) on or off.",
      parameters: { type: "object", properties: { on: { type: "boolean" } }, required: ["on"] },
    },
  },
  {
    type: "function",
    function: {
      name: "show_link",
      description: "Show the visitor a button for one of Shreya's links. They decide whether to click it.",
      parameters: {
        type: "object",
        properties: { link: { type: "string", enum: [...LINKS] } },
        required: ["link"],
      },
    },
  },
];

/** Tools for a guide: pro mode exists only on the Pastel page. */
export function toolsFor(withPro: boolean) {
  return withPro ? ACTION_TOOLS : ACTION_TOOLS.filter((t) => t.function.name !== "set_pro_mode");
}

export function agentRules(withPro: boolean) {
  return AGENT_RULES.replace("set_pro_mode, ", withPro ? "set_pro_mode, " : "");
}

export const AGENT_RULES = `Actions (you are an agent on this page)
- You have tools that act on the visitor's page: scroll_to_section, open_project, open_resume, set_pro_mode, show_link.
- Use them when the visitor asks to see, open, show, go to or find something ("show me her projects", "open her resume", "take me to her research", "where's her GitHub?"). Also use one when it clearly helps an answer, e.g. open_project when explaining a featured project.
- In the same reply, always write one or two short sentences as well, saying what you are showing them.
- Every time the visitor asks for something on the page, call the tool again in that reply, even if you did it earlier in the chat. Saying "I've opened it" without a tool call does nothing, so never say it without the call.
- At most ${MAX_ACTIONS} tool calls per reply. Don't call tools for small talk.
- Only these tools exist. You cannot send emails or messages, fill in forms or browse other websites; if asked, say so and offer show_link instead.`;

/** Keyword-based actions for offline mode, so Mochi still acts without a model. */
export function offlineActions(question: string): MochiAction[] {
  const q = question.toLowerCase();
  const out: MochiAction[] = [];
  const project = projects.find((p) => q.includes(p.name.toLowerCase()) || q.includes(p.id));
  if (project) out.push({ type: "open_project", project: project.id });
  if (/\b(resume|cv)\b/.test(q)) out.push({ type: "open_resume" });
  if (/\bgithub\b/.test(q)) out.push({ type: "show_link", link: "github" });
  if (/\blinkedin\b/.test(q)) out.push({ type: "show_link", link: "linkedin" });
  if (/\b(email|contact|reach)\b/.test(q)) out.push({ type: "show_link", link: "email" });
  if (!out.length && /\b(show|take me|go to|open|where)\b/.test(q)) {
    const map: [RegExp, SectionId][] = [
      [/project|built/, "projects"],
      [/intern|experience|work/, "experience"],
      [/research|urop|paper/, "research"],
      [/skill|stack|tech/, "skills"],
      [/achiev|award|hackathon|certif/, "achievements"],
      [/about|cgpa|education/, "about"],
      [/contact/, "contact"],
    ];
    const hit = map.find(([re]) => re.test(q));
    if (hit) out.push({ type: "scroll_to_section", section: hit[1] });
  }
  return out.slice(0, MAX_ACTIONS);
}
