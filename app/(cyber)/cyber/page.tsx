import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Research } from "@/components/sections/Research";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/content/site";
import { AgentLayer } from "@/components/agent/AgentLayer";

/** Resume buttons render only when the PDF actually exists — no dead links. */
function resolveResume(): string | null {
  if (!site.resumeFile) return null;
  const file = path.join(process.cwd(), "public", site.resumeFile);
  return fs.existsSync(file) ? `/${site.resumeFile}` : null;
}

export default function Home() {
  const resume = resolveResume();
  return (
    <>
      <AnimatedBackground />
      <Navbar resume={resume} />
      <main id="main">
        <Hero resume={resume} />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Achievements />
        <Contact resume={resume} />
      </main>
      <Footer />
      <AgentLayer persona="byte" resume={resume} />
    </>
  );
}
