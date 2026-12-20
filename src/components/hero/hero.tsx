"use client";

import dynamic from "next/dynamic";

import { now } from "@/lib/site";

// three.js only runs in the browser; the text renders immediately without it
const RobotArmScene = dynamic(() => import("./robot-arm-scene"), { ssr: false });

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate h-[calc(100svh-4rem)] min-h-[560px] max-h-[1000px] overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 90% at 75% 10%, #fffaf3 0%, var(--color-paper) 55%, var(--color-paper-deep) 100%)",
      }}
    >
      <RobotArmScene avoidSelector="#hero-headline" />

      <div className="gutter pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end pb-10 md:justify-center md:pb-0">
        <div className="max-w-xl space-y-5 md:space-y-6">
          <p className="eyebrow">ML engineer · Quantization · TinyML · Edge AI</p>
          <h1
            id="hero-headline"
            className="w-fit font-display text-[2.15rem] font-extrabold leading-[1.03] tracking-[-0.02em] sm:text-5xl lg:text-[4.2rem]"
          >
            Making neural networks <span className="text-orange">small enough</span>{" "}for robots &amp; chips.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            I research how to quantize neural networks so they run on chips without a floating-point unit, and build
            ML systems end to end, from data pipelines to deployed APIs.
          </p>
          <div className="pointer-events-auto flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-ink/20 bg-card/70 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-orange hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              Get in touch
            </a>
          </div>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line pt-4 font-mono text-xs text-ink-soft sm:text-sm">
            <span className="font-medium tracking-[0.12em] text-red">NOW</span>
            {now.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
