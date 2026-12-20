import { Bot, Brain, MessagesSquare, Network, Sparkles, Webhook, type LucideIcon } from "lucide-react";
import {
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siBootstrap,
  siFlutter,
  siMongodb,
  siSqlite,
  siPytorch,
  siTensorflow,
  siStreamlit,
  siFlask,
  siPlotly,
  siRazorpay,
  siQgis,
  siOpenstreetmap,
  siKubernetes,
  siFigma,
  siGooglemaps,
  siSvg,
  siGdal,
  siPandas,
  siReact,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

const brand: Record<string, SimpleIcon> = {
  C: siC,
  "C++": siCplusplus,
  Java: siOpenjdk,
  Python: siPython,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  HTML: siHtml5,
  CSS: siCss,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Prisma: siPrisma,
  Neon: siNeon,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Postman: siPostman,
  Bootstrap: siBootstrap,
  Flutter: siFlutter,
  "React Native": siReact,
  MongoDB: siMongodb,
  SQLite: siSqlite,
  PyTorch: siPytorch,
  TensorFlow: siTensorflow,
  Streamlit: siStreamlit,
  Flask: siFlask,
  Dash: siPlotly,
  Razorpay: siRazorpay,
  QGIS: siQgis,
  OpenStreetMap: siOpenstreetmap,
  Kubernetes: siKubernetes,
  Figma: siFigma,
  "Google Maps API": siGooglemaps,
  SVG: siSvg,
  GDAL: siGdal,
  GeoPandas: siPandas,
};
const conceptIcon: Record<string, LucideIcon> = {
  "REST APIs": Webhook,
  "Machine Learning": Brain,
  "Deep Learning": Network,
  "Generative AI": Sparkles,
  LLMs: MessagesSquare,
  "Reinforcement Learning": Bot,
};

/** Recognisable logo for a technology (simple-icons), or a lucide glyph for concepts. Rendered on the server. */
export function TechIcon({ name, className = "size-6" }: { name: string; className?: string }) {
  const b = brand[name];
  if (b) {
    // Very light brand colours (e.g. JavaScript yellow) get a darker shade for contrast on cream.
    const light = ["F7DF1E", "FFFFFF"].includes(b.hex);
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <path d={b.path} fill={light ? "#B89600" : `#${b.hex}`} />
      </svg>
    );
  }
  const Icon = conceptIcon[name] ?? Sparkles;
  return <Icon className={`${className} text-violet`} aria-hidden />;
}
