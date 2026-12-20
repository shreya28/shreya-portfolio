"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { ProjectArt } from "./ProjectVisuals";
import type { Project } from "@/content/classic";

/** Frames a project's composition with its accent light; animations pause off-screen. */
export function ArtFrame({ project, className = "" }: { project: Project; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  return (
    <div ref={ref} data-active={inView} className={`relative overflow-hidden bg-ink-900 ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `radial-gradient(80% 70% at 50% 40%, ${project.accent}1f, transparent 70%)` }}
      />
      <div aria-hidden className="hairline-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      <div className="relative h-full w-full">
        <ProjectArt kind={project.visual} />
      </div>
    </div>
  );
}
