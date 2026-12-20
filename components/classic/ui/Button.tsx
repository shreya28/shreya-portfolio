import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-medium tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-300 ease-out active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-ink-950 hover:bg-white",
  ghost: "border border-line-strong text-fg hover:border-white/30 hover:bg-white/[0.04]",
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

export function LinkButton({ href, variant = "primary", children, external, download, icon, className = "" }: Props) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      <span>{children}</span>
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight className="size-4" aria-hidden />}
      </span>
    </a>
  );
}
