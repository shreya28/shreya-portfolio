import { portfolioFacts } from "./knowledge";

/**
 * Mochi's last-resort brain: retrieval over the same verified facts the AI
 * gets (portfolioFacts), with no model and no network. Used only when every
 * AI provider is down or none is configured.
 *
 * - Chunking: one passage per "###" entry (each role, project), per "- "
 *   bullet in list sections (each certification, award, club, skill group),
 *   plus an overview passage per "##" section that names its entries, so
 *   "what internships has she done?" finds the whole list.
 * - Ranking: BM25 with headings weighted double and a small synonym map
 *   ("internship" → experience, "gpa" → education ...).
 * - Answer: the best passages, quoted from the facts. Nothing is generated,
 *   so nothing can be made up. Returns null when nothing matches well.
 */

type Passage = { title: string; section: string; body: string[]; tokens: string[]; len: number };

const STOP = new Set(
  "a an the and or but of to in on at for from by with about as is are was were be been being do does did has have had her hers she he him his it its this that these those what which who whom whose where when why how can could would should will shall may might must i me my we our you your they them their there here any all some tell show give list please know more much many also just like into over than then so not no yes ok okay mochi shreya shreyas sudhakar".split(
    " ",
  ),
);

const SYNONYMS: Record<string, string[]> = {
  intern: ["experience", "role"],
  internship: ["experience", "role"],
  job: ["experience", "role"],
  work: ["experience", "role"],
  worked: ["experience"],
  company: ["experience"],
  companies: ["experience"],
  employer: ["experience"],
  cgpa: ["education", "cgpa"],
  gpa: ["education", "cgpa"],
  grade: ["education", "cgpa"],
  marks: ["education"],
  score: ["education"],
  college: ["education", "srmist"],
  university: ["education", "srmist"],
  degree: ["education"],
  study: ["education"],
  school: ["education", "cbse"],
  project: ["projects"],
  built: ["projects"],
  build: ["projects"],
  app: ["projects"],
  skill: ["skills"],
  stack: ["skills", "stack"],
  tech: ["skills", "technologies"],
  technology: ["skills", "technologies"],
  language: ["skills", "languages"],
  framework: ["skills"],
  tools: ["skills", "tools"],
  certificate: ["certifications"],
  certification: ["certifications"],
  certified: ["certifications"],
  course: ["certifications"],
  award: ["achievements"],
  won: ["achievements"],
  win: ["achievements"],
  hackathon: ["achievements", "hackathon"],
  competition: ["achievements"],
  achievement: ["achievements"],
  club: ["leadership", "activities"],
  society: ["leadership", "activities"],
  volunteer: ["leadership", "activities"],
  extracurricular: ["leadership", "activities"],
  activity: ["leadership", "activities"],
  team: ["leadership"],
  contact: ["contact", "email"],
  reach: ["contact", "email"],
  hire: ["contact"],
  email: ["contact", "email"],
  mail: ["contact", "email"],
  research: ["research"],
  paper: ["research", "ieee"],
  publication: ["research", "ieee"],
  journal: ["research", "ieee"],
  urop: ["research", "urop"],
  about: ["intro", "about"],
  introduce: ["intro", "about"],
  yourself: ["intro", "about"],
  background: ["intro", "about"],
  speak: ["spoken", "languages"],
};

function normalise(text: string) {
  return text
    .toLowerCase()
    .replace(/c\+\+/g, " cpp ")
    .replace(/c#/g, " csharp ")
    .replace(/\b(next|node|react|three)\.js\b/g, "$1js")
    .replace(/https?:\/\/\S+/g, " ");
}

function stem(w: string) {
  if (w.startsWith("internship")) return "intern";
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && w.endsWith("es") && !w.endsWith("ses")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
  return w;
}

function tokenize(text: string) {
  return normalise(text)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem);
}

function queryTokens(q: string) {
  const out: string[] = [];
  for (const raw of normalise(q).split(/[^a-z0-9]+/)) {
    if (raw.length < 2 || STOP.has(raw)) continue;
    out.push(stem(raw));
    const syn = SYNONYMS[raw] ?? SYNONYMS[stem(raw)];
    if (syn) out.push(...syn.map(stem));
  }
  return out;
}

const clean = (s: string) => s.replace(/^#+\s*/, "").replace(/\s*\(use these job titles exactly\)/i, "").replace(/\s*\(no proficiency levels are claimed\)/i, "");

/** Splits the facts document into passages. */
function chunk(doc: string): Passage[] {
  const raw: { title: string; section: string; body: string[] }[] = [];
  let section = "Overview";
  let sectionLines: string[] = [];
  let entries: string[] = [];
  let current: { title: string; section: string; body: string[] } | null = null;

  const flushSection = () => {
    if (current) raw.push(current);
    current = null;
    const bullets = sectionLines.filter((l) => l.startsWith("- "));
    const prose = sectionLines.filter((l) => !l.startsWith("- ") && l.trim());
    if (entries.length) {
      // Overview of a section made of entries (experience, projects).
      raw.push({ title: section, section, body: [...prose, ...entries.map((e) => `- ${e}`)] });
    } else if (bullets.length >= 3) {
      // List section: the whole list, its prose on its own, and each item on its own.
      raw.push({ title: section, section, body: [...prose, ...bullets] });
      if (prose.length) raw.push({ title: section, section, body: prose });
      bullets.forEach((b) => raw.push({ title: section, section, body: [b] }));
    } else if (prose.length || bullets.length) {
      raw.push({ title: section, section, body: [...prose, ...bullets] });
    }
    sectionLines = [];
    entries = [];
  };

  for (const line of doc.split("\n")) {
    if (line.startsWith("## ")) {
      flushSection();
      section = clean(line);
    } else if (line.startsWith("### ")) {
      if (current) raw.push(current);
      const title = clean(line);
      entries.push(title);
      current = { title, section, body: [] };
    } else if (line.startsWith("# ")) {
      continue;
    } else if (current) {
      if (line.trim()) current.body.push(line);
    } else if (line.trim()) {
      sectionLines.push(line);
    }
  }
  flushSection();

  return raw.map((p) => {
    const titleTokens = tokenize(`${p.title} ${p.section}`);
    const tokens = [...titleTokens, ...titleTokens, ...tokenize(p.body.join(" "))];
    return { ...p, tokens, len: tokens.length };
  });
}

let index: { passages: Passage[]; idf: Map<string, number>; avgLen: number } | null = null;

function getIndex() {
  if (index) return index;
  const passages = chunk(portfolioFacts());
  const df = new Map<string, number>();
  for (const p of passages) for (const t of new Set(p.tokens)) df.set(t, (df.get(t) ?? 0) + 1);
  const n = passages.length;
  const idf = new Map<string, number>();
  for (const [t, d] of df) idf.set(t, Math.log(1 + (n - d + 0.5) / (d + 0.5)));
  const avgLen = passages.reduce((s, p) => s + p.len, 0) / Math.max(1, n);
  index = { passages, idf, avgLen };
  return index;
}

const K1 = 1.2;
const B = 0.75;

/** Ranked passages for a question (BM25). Exported for tests. */
export function retrieve(question: string, k = 3) {
  const { passages, idf, avgLen } = getIndex();
  const q = queryTokens(question);
  if (!q.length) return [];
  const scored = passages.map((p) => {
    const tf = new Map<string, number>();
    for (const t of p.tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    let score = 0;
    for (const t of new Set(q)) {
      const f = tf.get(t);
      if (!f) continue;
      score += (idf.get(t) ?? 0) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * p.len) / avgLen)));
    }
    return { p, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, k * 3);
}

/** Minimum BM25 score for the best passage to count as an answer. */
const MIN_SCORE = 2.2;

const isItem = (p: Passage) => p.body.length === 1 && p.body[0].startsWith("- ");
const isWholeList = (p: Passage) => p.title === p.section && p.body.filter((l) => l.startsWith("- ")).length >= 3;

function trim(l: string) {
  return l.length > 420 ? `${l.slice(0, 417)}...` : l;
}

/** One block per passage; items from the same list are grouped under one heading. */
function render(picked: Passage[]) {
  const blocks: string[] = [];
  const grouped = new Map<string, string[]>();
  for (const p of picked) {
    if (isItem(p)) {
      const list = grouped.get(p.section) ?? [];
      if (!grouped.has(p.section)) {
        grouped.set(p.section, list);
        blocks.push(`\u0000${p.section}`);
      }
      list.push(trim(p.body[0]));
      continue;
    }
    const lines = p.body.slice(0, 14).map(trim);
    const prose = lines.filter((l) => !l.startsWith("- "));
    const bullets = lines.filter((l) => l.startsWith("- "));
    // The chat formatter needs bullets and prose in separate blocks.
    blocks.push([[`**${p.title}**`, ...prose].join("\n"), bullets.join("\n")].filter(Boolean).join("\n\n"));
  }
  return blocks
    .map((b) => (b.startsWith("\u0000") ? `**${b.slice(1)}**\n\n${grouped.get(b.slice(1))!.join("\n")}` : b))
    .join("\n\n");
}

/**
 * Answers from the facts by retrieval alone. Returns null when nothing in the
 * facts matches well enough, so the caller can say it doesn't know.
 */
export function ragAnswer(question: string): string | null {
  const ranked = retrieve(question);
  if (!ranked.length || ranked[0].score < MIN_SCORE) return null;
  const best = ranked[0].score;
  const close = ranked.filter((r) => r.score >= best * 0.6);
  // A section overview that ties with one of its entries answers the broader question: list it first.
  const overview = close.findIndex((r) => r.p.title === r.p.section && r.score >= best * 0.9 && !isItem(r.p));
  if (overview > 0) close.unshift(...close.splice(overview, 1));

  // A general question about a list ("which certifications?", "any clubs?"):
  // several of its items score about equally, so show the whole list.
  if (isItem(close[0].p)) {
    const section = close[0].p.section;
    const sameList = close.filter((r) => isItem(r.p) && r.p.section === section).length;
    if (sameList >= 2) {
      const whole = getIndex().passages.find((p) => p.section === section && isWholeList(p));
      if (whole) return `Here's what my notes say:\n\n${render([whole])}`;
    }
  }

  const picked: Passage[] = [];
  for (const { p } of close) {
    if (picked.length >= 3) break;
    // Never repeat a line that an already chosen passage shows.
    if (picked.some((x) => p.body.every((l) => x.body.includes(l)))) continue;
    picked.push(p);
  }
  return `Here's what my notes say:\n\n${render(picked)}`;
}
