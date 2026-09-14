import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`glass-panel ${hover ? "glass-panel-hover" : ""} rounded-2xl p-7 md:p-9 ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative px-5 py-20 md:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      <span className="inline-block h-px w-8 bg-teal/60" />
      {children}
    </p>
  );
}

export function Heading({
  children,
  className = "",
  as: As = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <As
      className={`text-balance text-3xl font-semibold leading-[1.08] md:text-5xl ${className}`}
    >
      {children}
    </As>
  );
}

export function CTAButton({
  to,
  children,
  variant = "solid",
  external,
}: {
  to: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
}) {
  const cls =
    variant === "solid"
      ? "bg-teal text-primary-foreground hover:teal-glow"
      : "glass-panel text-foreground hover:border-teal/50";
  const inner = (
    <span className="inline-flex items-center gap-2">
      {children}
      <span aria-hidden="true">&rarr;</span>
    </span>
  );
  const base = `inline-flex items-center justify-center rounded-full px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${cls}`;

  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={base}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to} className={base}>
      {inner}
    </Link>
  );
}

export function RingMotif({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <div className="relative h-[520px] w-[520px] opacity-40">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="ring-backdrop"
            style={{
              inset: `${i * 52}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="glass-panel rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
      {children}
    </span>
  );
}
