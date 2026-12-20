"use client";

import { validateAction, type MochiAction } from "@/lib/mochi/actions";
import { openResume } from "./ResumeViewer";

/**
 * Carries out one of Mochi's page actions in the browser. Actions are
 * re-validated here, so nothing outside the allowlist can run even if the
 * stream were tampered with. Links are never opened automatically.
 */
export function runAction(action: MochiAction, ctx: { setPro: (on: boolean) => void }) {
  const a = validateAction(action.type, action as unknown as Record<string, unknown>);
  if (!a) return false;
  const smooth = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  switch (a.type) {
    case "scroll_to_section":
      document.getElementById(a.section)?.scrollIntoView({ behavior: smooth, block: "start" });
      return true;
    case "open_project":
      document.getElementById("projects")?.scrollIntoView({ behavior: "auto", block: "start" });
      // Let the cards mount/reveal before asking the right one to open.
      setTimeout(() => window.dispatchEvent(new CustomEvent("mochi-open-project", { detail: a.project })), 120);
      return true;
    case "open_resume":
      openResume();
      return true;
    case "set_pro_mode":
      ctx.setPro(a.on);
      return true;
    case "show_link":
      return false; // shown as a button; the visitor decides
  }
}

/**
 * Whether an action should run as soon as Mochi says it. On phones the chat
 * covers the page, so scrolling actions wait for the visitor to tap them.
 */
export function autoRuns(a: MochiAction, phone: boolean) {
  if (a.type === "show_link") return false;
  if (phone && (a.type === "scroll_to_section" || a.type === "open_project")) return false;
  return true;
}
