import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/animations/reveal";
import { FixedPointDemo } from "@/components/work/fixed-point-demo";
import { LeadLagMap } from "@/components/work/lead-lag-map";
import { pageMetadata } from "@/lib/metadata";
import { caseStudies, getCaseStudy, getNextCaseStudy, type Chapter, type Figure } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({ title: study.title, description: study.summary, path: `/work/${slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const next = getNextCaseStudy(slug);

  return (
    <main>
      {/* Header */}
      <header className="gutter mx-auto max-w-6xl pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Link href="/#work" className="font-mono text-sm text-ink-soft hover:text-orange">
          ← All work
        </Link>
        <div className="mt-8 max-w-4xl space-y-5">
          <p className="eyebrow">{study.kind}</p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
            {study.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl">{study.result}</p>
        </div>

        <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">Role</dt>
            <dd className="mt-1.5 font-medium">{study.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">Timeline</dt>
            <dd className="mt-1.5 font-medium">{study.timeline}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">Stack</dt>
            <dd className="mt-1.5 flex flex-wrap gap-1.5">
              {study.stack.map((s) => (
                <span key={s} className="rounded-full bg-paper-deep px-2.5 py-1 font-mono text-xs text-ink-soft">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {study.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-orange"
            >
              {l.label} ↗
            </a>
          ))}
        </div>

        {study.publications?.length ? (
          <div className="mt-8 max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">Written up as</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {study.publications.map((pub) => (
                <li key={pub.title} className="py-3">
                  <p className="font-semibold">{pub.title}</p>
                  <p className="mt-0.5 text-sm text-ink-soft">{pub.venue}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      {study.hero ? (
        <section className="gutter mx-auto max-w-6xl pb-12">
          <FigureBlock figure={study.hero} preload />
        </section>
      ) : null}

      {/* Key numbers */}
      <section className="border-y border-line bg-card">
        <dl className="gutter mx-auto grid max-w-6xl gap-8 py-10 sm:grid-cols-3">
          {study.keyNumbers.map((k) => (
            <Reveal key={k.value}>
              <dt className="font-display text-3xl font-extrabold text-orange tabular-nums sm:text-4xl">{k.value}</dt>
              <dd className="mt-2 text-ink-soft">{k.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Body */}
      <article className="gutter mx-auto max-w-6xl space-y-20 py-20 sm:py-24">
        <Block label="Problem">
          <p className="text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{study.problem}</p>
        </Block>

        {study.demo === "fixed-point" ? (
          <Block label="Try it">
            <p className="mb-6 leading-relaxed text-ink-soft">
              A fixed-point format is written as total bits / fractional bits: 8/4 means 8 bits, 4 of them after the
              binary point. More fractional bits give finer steps but a smaller range, so large values clip. Drag the
              sliders to see the trade-off every tensor in a network faces.
            </p>
            <FixedPointDemo />
          </Block>
        ) : null}

        {study.chapters ? (
          study.chapters.map((chapter, i) => <ChapterBlock key={chapter.title} chapter={chapter} index={i + 1} />)
        ) : (
          <>
            {study.approach ? (
              <Block label="Approach">
                <ul className="space-y-4">
                  {study.approach.map((a) => (
                    <li key={a} className="flex gap-4 leading-relaxed">
                      <span aria-hidden className="mt-2.5 h-0.5 w-4 flex-none bg-orange" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            ) : null}
            {study.figures?.length ? (
              <Block label="Results">
                <div className={`grid gap-8 ${study.figures.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {study.figures.map((f) => (
                    <FigureBlock key={f.src} figure={f} />
                  ))}
                </div>
              </Block>
            ) : null}
          </>
        )}

        <Block label="What I learned">
          <ul className="space-y-4">
            {study.learned.map((l) => (
              <li key={l} className="flex gap-4 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-0.5 w-4 flex-none bg-orange" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
          {study.next ? (
            <p className="mt-8 rounded-xl border-l-4 border-orange bg-card p-5 leading-relaxed">
              <span className="font-semibold">Next: </span>
              {study.next}
            </p>
          ) : null}
        </Block>
      </article>

      {/* Next case study */}
      <section className="border-t border-line bg-paper-deep">
        <Link
          href={`/work/${next.slug}`}
          className="gutter group mx-auto flex max-w-6xl flex-col gap-2 py-14 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="eyebrow">Next case study</p>
            <p className="mt-2 font-display text-3xl font-extrabold tracking-tight group-hover:text-orange sm:text-4xl">
              {next.title}
            </p>
          </div>
          <span className="text-3xl text-orange transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </section>
    </main>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-5 md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-orange md:pt-1.5">{label}</h2>
      <div className="max-w-3xl">{children}</div>
    </Reveal>
  );
}

function FigureBlock({ figure, preload = false }: { figure: Figure; preload?: boolean }) {
  return (
    <figure className={`space-y-3 ${figure.size === "medium" ? "max-w-2xl" : figure.size === "small" ? "max-w-md" : ""}`}>
      <div className="overflow-hidden rounded-xl border border-line bg-white p-2 sm:p-4">
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          preload={preload}
          sizes="(min-width: 1152px) 1100px, 100vw"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="max-w-3xl text-sm leading-relaxed text-ink-soft">{figure.caption}</figcaption>
    </figure>
  );
}

function ChapterBlock({ chapter, index }: { chapter: Chapter; index: number }) {
  return (
    <Reveal className="space-y-8">
      <div className="grid gap-5 md:grid-cols-[12rem_1fr] md:gap-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-orange md:pt-2">Step {index}</p>
        <div className="max-w-3xl space-y-4">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{chapter.title}</h2>
          {chapter.body.map((p) => (
            <p key={p.slice(0, 40)} className="leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className="space-y-8 md:pl-[14.5rem]">
        {chapter.figures ? (
          <div className={chapter.figureLayout === "grid" ? "grid gap-6 sm:grid-cols-2" : "space-y-8"}>
            {chapter.figures.map((f) => (
              <FigureBlock key={f.src} figure={f} />
            ))}
          </div>
        ) : null}

        {chapter.steps ? (
          <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
            {chapter.steps.map((step, i) => (
              <li key={step.label} className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-stretch">
                <div className="flex-1 rounded-xl border border-line bg-card p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-orange">{step.label}</p>
                  <p className="mt-1 text-sm font-medium leading-snug">{step.detail}</p>
                </div>
                {i < chapter.steps!.length - 1 ? (
                  <span aria-hidden className="self-center text-orange sm:px-0.5">
                    <span className="sm:hidden">↓</span>
                    <span className="hidden sm:inline">→</span>
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}

        {chapter.chips ? (
          <ul className="flex flex-wrap gap-2">
            {chapter.chips.map((c) => (
              <li key={c} className="rounded-full border border-line bg-card px-3 py-1.5 text-sm font-medium">
                {c}
              </li>
            ))}
          </ul>
        ) : null}

        {chapter.diagram === "lead-lag" ? <LeadLagMap /> : null}

        {chapter.table ? (
          <div className="overflow-x-auto rounded-xl border border-line bg-card">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <caption className="px-4 pt-4 text-left text-sm text-ink-soft">{chapter.table.caption}</caption>
              <thead>
                <tr className="border-b border-line">
                  {chapter.table.columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-ink-soft">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chapter.table.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-0">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={`px-4 py-3 tabular-nums ${j === 0 ? "font-medium" : ""} ${
                          j === row.length - 1 ? "font-semibold text-orange-deep" : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <p className="rounded-xl border-l-4 border-orange bg-card p-5 font-semibold leading-relaxed">{chapter.takeaway}</p>
      </div>
    </Reveal>
  );
}
