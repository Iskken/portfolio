import type { ReactNode } from "react";

import { Reveal } from "@/components/animations/reveal";

type SectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`gutter mx-auto max-w-6xl py-20 sm:py-28 ${className}`}>
      <Reveal className="mb-10 max-w-2xl space-y-3 sm:mb-14">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
        {intro ? <p className="text-lg leading-relaxed text-ink-soft">{intro}</p> : null}
      </Reveal>
      {children}
    </section>
  );
}
