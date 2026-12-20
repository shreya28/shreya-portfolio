import fs from "node:fs";
import path from "node:path";
import { achievements, certifications, experience, leadership, moreProjects, projects, site } from "@/content/site";
import { achievementExtras } from "@/content/pastel";
import { Nav } from "@/components/pastel/Nav";
import { Hero, type FloatingIcon } from "@/components/pastel/Hero";
import { About, Research, Skills } from "@/components/pastel/Sections";
import { Heading } from "@/components/pastel/Heading";
import { ProjectShowcase } from "@/components/pastel/Projects";
import { Timeline } from "@/components/pastel/Timeline";
import { Collectibles } from "@/components/pastel/Collectibles";
import { Credentials } from "@/components/pastel/Credentials";
import { Contact } from "@/components/pastel/Contact";
import { Guide } from "@/components/pastel/Guide";
import { CursorSparkles } from "@/components/pastel/CursorSparkles";
import { MochiProvider } from "@/components/pastel/MochiContext";
import { MochiChat } from "@/components/pastel/MochiChat";
import { Loader } from "@/components/pastel/Loader";
import { ResumeViewer } from "@/components/pastel/ResumeViewer";
import { TechIcon } from "@/components/pastel/TechIcon";

function resolveResume(): string | null {
  if (!site.resumeFile) return null;
  return fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;
}

/* Kept to the right and bottom of the illustration so Mochi's speech area (top-left) stays clear. */
const heroIcons: Omit<FloatingIcon, "node">[] = [
  // Centred on the circle's rim (centre 50/50, radius 45%). Desktop: Python left, React/GenAI/TS across the top-right
  // (clear of Mochi's bubble stage top-left and the cards at the bottom). Phone: React/GenAI on the lower sides,
  // away from the buttons above the circle.
  { name: "Python", pos: "left-[6%] top-[45%] -translate-x-1/2 -translate-y-1/2", float: "float-a" },
  { name: "React", pos: "left-[10%] top-[70%] lg:left-[68%] lg:top-[8%] -translate-x-1/2 -translate-y-1/2", float: "float-b" },
  { name: "TypeScript", pos: "left-[93%] top-[38%] -translate-x-1/2 -translate-y-1/2", float: "float-a" },
  { name: "Generative AI", pos: "left-[90%] top-[70%] lg:left-[76%] lg:top-[34%] -translate-x-1/2 -translate-y-1/2", float: "float-b" },
];

export default function PastelPage() {
  const resume = resolveResume();
  const icons: FloatingIcon[] = heroIcons.map((i) => ({ ...i, node: <TechIcon name={i.name} className="size-6 sm:size-7" /> }));
  const internshipCount = experience.filter((e) => /intern/i.test(e.role)).length;

  return (
    <MochiProvider>
      <Loader />
      <div aria-hidden className="dream-bg fixed inset-0 -z-10" />
      <Nav resume={resume} />
      <main id="main">
        <Hero icons={icons} />
        <About />

        <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-32">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Heading
              id="experience"
              kicker={`${internshipCount} internships · founding team · research`}
              title={
                <>
                  From learning to <span className="font-serif font-semibold italic text-hot">actually building things.</span>
                </>
              }
              intro="Internships first-hand, with real teams and real codebases. Exact titles, straight from the resume."
              starColor="#BCEFD9"
            />
            <Timeline items={experience} />
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Heading
              id="projects"
              kicker="My little creations"
              title={
                <>
                  Made with curiosity, caffeine <span className="font-serif font-semibold italic text-violet">and questionable debugging decisions.</span>
                </>
              }
              intro="Open a card for how it's built, or ask Mochi to explain any of them."
              starColor="#BDE6FF"
            />
            <ProjectShowcase projects={projects} more={moreProjects} github={site.github} />
          </div>
        </section>

        <Research />
        <Skills />

        <section id="achievements" aria-labelledby="achievements-title" className="relative py-24 md:py-32">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Heading
              id="achievements"
              kicker="Achievements & certifications"
              title={
                <>
                  Collecting milestones <span className="font-serif font-semibold italic text-violet">like they&apos;re Pokémon.</span>
                </>
              }
              intro="Tap a card to flip it. Mochi throws confetti. She can't help it."
              starColor="#FFD84D"
            />
            <Collectibles items={achievements} extras={achievementExtras} />
            <Credentials certifications={certifications} leadership={leadership} />
          </div>
        </section>

        <Contact resume={resume} />
      </main>
      <Guide />
      <MochiChat />
      <ResumeViewer resume={resume} />
      <CursorSparkles />
    </MochiProvider>
  );
}
