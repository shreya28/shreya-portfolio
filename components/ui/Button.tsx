"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex h-12 items-center justify-center gap-2.5 rounded-lg px-6 text-[14px] font-medium tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow] duration-300 ease-out";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-ink-950 hover:bg-white hover:shadow-[0_0_0_1px_rgba(0,245,255,0.5),0_8px_30px_-8px_rgba(0,245,255,0.45)]",
  ghost: "border border-line-strong bg-ink-850/40 text-fg hover:border-cyan/50 hover:bg-ink-850",
};

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
  icon?: React.ReactNode;
  className?: string;
};

/**
 * Link styled as a button, with a small magnetic pull towards the cursor.
 * The pull only runs for fine pointers and never under reduced motion.
 */
export function LinkButton({ href, variant = "primary", children, external, download, icon, className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      <span>{children}</span>
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">
        {icon ?? <ArrowUpRight className="size-4" aria-hidden />}
      </span>
    </motion.a>
  );
}
