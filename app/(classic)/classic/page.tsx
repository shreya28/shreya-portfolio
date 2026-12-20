import fs from "node:fs";
import path from "node:path";
import { Nav } from "@/components/classic/Nav";
import { Hero } from "@/components/classic/Hero";
import { About } from "@/components/classic/About";
import { ExperienceSection } from "@/components/classic/Experience";
import { Projects } from "@/components/classic/Projects";
import { Skills } from "@/components/classic/Skills";
import { Research } from "@/components/classic/Research";
import { Achievements } from "@/components/classic/Achievements";
import { Contact } from "@/components/classic/Contact";
import { Footer } from "@/components/classic/Footer";
import { site } from "@/content/classic";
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
      <Nav resume={resume} />
      <main id="main">
        <Hero resume={resume} />
        <About />
        <ExperienceSection />
        <Projects />
        <Skills />
        <Research />
        <Achievements />
        <Contact resume={resume} />
      </main>
      <Footer />
      <AgentLayer persona="nova" resume={resume} />
    </>
  );
}
