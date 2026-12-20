/** Small browser helpers shared by the Studio client components. */

export type Theme = "dark" | "light";

export const PALETTE_EVENT = "studio:palette";
export const THEME_EVENT = "studio:theme";

export function openPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Switches theme; where supported, the new theme grows out of `origin` as a circle. */
export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("studio-theme", next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  };

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };
  if (!doc.startViewTransition || prefersReducedMotion()) {
    apply();
    return;
  }

  const transition = doc.startViewTransition(apply);
  const o = origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const r = Math.hypot(Math.max(o.x, window.innerWidth - o.x), Math.max(o.y, window.innerHeight - o.y));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${o.x}px ${o.y}px)`, `circle(${r}px at ${o.x}px ${o.y}px)`] },
        { duration: 480, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
