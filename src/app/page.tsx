import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/animations/reveal";
import { Hero } from "@/components/hero/hero";
import { NewsletterSignup } from "@/components/newsletter/newsletter-signup";
import { Section } from "@/components/shared/section";
import { about, awards, caseStudies, education, experience, newsletter, otherProjects, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines which profiles belong to the same person
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/profile.jpg`,
  jobTitle: "ML engineer",
  description: site.description,
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  const [lead, ...rest] = caseStudies;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Hero />

      {/* About */}
      <section className="border-y border-line bg-card">
        <Reveal className="gutter mx-auto grid max-w-6xl gap-6 py-14 sm:py-16 md:grid-cols-[12rem_1fr]">
          <p className="eyebrow pt-1.5">About</p>
          <p className="max-w-3xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{about}</p>
        </Reveal>
      </section>

      {/* Featured work */}
      <Section
        id="work"
        eyebrow="Selected work"
        title="Research that makes models smaller, and systems that ship them"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <CaseStudyCard study={lead} large />
          </Reveal>
          {rest.map((study, i) => (
            <Reveal key={study.slug} delay={0.08 * (i + 1)}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">Also building</h3>
          <ul className="divide-y divide-line border-y border-line">
            {otherProjects.map((p) => (
              <li key={p.title} className="grid gap-2 py-5 sm:grid-cols-[16rem_7rem_1fr] sm:gap-6">
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className="font-semibold underline decoration-orange/50 decoration-2 underline-offset-4 hover:text-orange"
                  >
                    {p.title} ↗
                  </a>
                ) : (
                  <span className="font-semibold">{p.title}</span>
                )}
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-orange sm:pt-1">{p.status}</span>
                <span className="text-ink-soft">{p.description}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* Experience & education */}
      <section className="bg-paper-deep">
        <Section id="experience" eyebrow="Experience" title="Three internships, one direction">
          <ol className="relative space-y-10 border-l-2 border-line pl-8">
            {[...experience, education].map((item, i) => (
              <li key={item.title} className="relative">
                <Reveal delay={0.05 * i}>
                  <span
                    aria-hidden
                    className={`absolute -left-[2.45rem] top-1.5 size-3.5 rounded-full border-2 border-paper-deep ${
                      item === education ? "bg-ink" : "bg-orange"
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <span className="text-ink-soft">· {item.organization}</span>
                    {item.dates ? (
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-soft">{item.dates}</span>
                    ) : null}
                  </div>
                  <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>
      </section>

      {/* Recognition */}
      <Section eyebrow="Recognition" title="Three research awards">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={0.08 * i}>
              <figure className="overflow-hidden rounded-2xl border border-line bg-card">
                <div className="relative aspect-[4/3] bg-paper-deep">
                  <Image
                    src={a.image.src}
                    alt={`${a.title}, ${a.event} ${a.year}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="space-y-1 p-5">
                  <p className="font-bold">{a.title}</p>
                  <p className="text-sm text-ink-soft">
                    {a.event}, {a.year} · {a.project}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {newsletter.buttondownUsername ? (
        <section className="gutter mx-auto max-w-6xl pb-20 sm:pb-28">
          <NewsletterSignup />
        </section>
      ) : null}

      {/* Contact */}
      <section id="contact" className="bg-ink text-paper">
        <Reveal className="gutter mx-auto grid max-w-6xl gap-10 py-20 sm:py-28 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div className="space-y-4">
            <p className="eyebrow">Contact</p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Hiring for ML or edge AI? Let&apos;s talk.
            </h2>
            <p className="max-w-md text-lg text-paper/70">
              Open to remote AI and ML engineering roles, and to anything that puts models on small devices.
            </p>
          </div>
          <ul className="space-y-3 font-mono text-sm sm:text-base">
            <li>
              <a className="break-all underline decoration-orange decoration-2 hover:text-orange" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-orange" href={site.github} target="_blank" rel="noopener">
                github.com/Iskken ↗
              </a>
            </li>
            <li>
              <a className="hover:text-orange" href={site.linkedin} target="_blank" rel="noopener">
                linkedin.com/in/iskender-imanaliev ↗
              </a>
            </li>
            <li className="pt-3">
              <a
                href={site.cvUrl}
                target="_blank"
                rel="noopener"
                className="inline-block rounded-full bg-orange px-5 py-2.5 font-sans font-semibold text-ink transition-colors hover:bg-paper"
              >
                Download CV
              </a>
            </li>
          </ul>
        </Reveal>
      </section>
    </main>
  );
}

function CaseStudyCard({ study, large = false }: { study: (typeof caseStudies)[number]; large?: boolean }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-line bg-card p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-orange/60 hover:shadow-[0_18px_40px_-24px_rgba(201,86,26,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange sm:p-8"
    >
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">{study.kind}</p>
        <h3 className={`font-display font-extrabold tracking-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
          {study.title}
        </h3>
        <p className={`leading-relaxed text-ink-soft ${large ? "max-w-3xl text-lg" : ""}`}>{study.summary}</p>
      </div>
      <div className="space-y-5">
        {large ? (
          <dl className="grid gap-4 sm:grid-cols-3">
            {study.keyNumbers.map((k) => (
              <div key={k.value} className="border-t border-line pt-3">
                <dt className="font-display text-2xl font-extrabold text-orange tabular-nums">{k.value}</dt>
                <dd className="mt-1 text-sm text-ink-soft">{k.label}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="border-t border-line pt-3 text-sm leading-relaxed">{study.result}</p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {study.stack.slice(0, large ? 4 : 3).map((s) => (
              <li key={s} className="rounded-full bg-paper-deep px-2.5 py-1 font-mono text-[0.7rem] text-ink-soft">
                {s}
              </li>
            ))}
          </ul>
          <span className="text-sm font-semibold text-orange">
            Read case study <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
