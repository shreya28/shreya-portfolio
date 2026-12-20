import fs from "node:fs";
import path from "node:path";
import { projects, site } from "@/content/site";
import { designModes } from "@/components/ui/ModeSwitch";
import { CommandPalette } from "@/components/studio/CommandPalette";
import { MobileHeader, Sidebar, StudioFooter, studioNav } from "@/components/studio/Shell";
import { AgentLayer } from "@/components/agent/AgentLayer";
import { About, Achievements, Contact, Experience, Intro, Projects, Research, Skills } from "@/components/studio/Sections";

/** Resume links render only when the PDF actually exists. */
function resolveResume(): string | null {
  if (!site.resumeFile) return null;
  return fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;
}

export default function StudioPage() {
  const resume = resolveResume();
  const links = [
    { label: "GitHub", href: site.github, keywords: "code repos" },
    { label: "LinkedIn", href: site.linkedin, keywords: "profile" },
    ...projects.filter((p) => p.live).map((p) => ({ label: `${p.name} — live demo`, href: p.live!, keywords: "project" })),
  ];
  const modes = designModes.filter((m) => m.id !== "studio").map((m) => ({ label: m.label, href: m.href }));

  return (
    <>
      <CommandPalette sections={studioNav} email={site.email} links={links} resume={resume} modes={modes} />
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:grid lg:grid-cols-[256px_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <Sidebar resume={resume} />
        <div className="min-w-0">
          <MobileHeader />
          <main id="main" className="max-w-[840px]">
            <Intro resume={resume} />
            <About />
            <Experience />
            <Projects />
            <Research />
            <Skills />
            <Achievements />
            <Contact resume={resume} />
          </main>
          <div className="max-w-[840px]">
            <StudioFooter />
          </div>
        </div>
      </div>
      <AgentLayer persona="pixel" resume={resume} />
    </>
  );
}
