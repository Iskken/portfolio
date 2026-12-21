import { pageMetadata } from "@/lib/metadata";
import { site, workWithMe } from "@/lib/site";

export const metadata = pageMetadata({ title: workWithMe.title, description: workWithMe.description, path: "/work-with-me" });

export default function WorkWithMePage() {
  return (
    <main>
      <div className="gutter mx-auto max-w-6xl py-14 sm:py-20">
        <header className="max-w-3xl space-y-4">
          <p className="eyebrow">{workWithMe.title}</p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
            {workWithMe.heading}
          </h1>
          <p className="text-lg leading-relaxed text-ink-soft sm:text-xl">{workWithMe.description}</p>
        </header>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {workWithMe.offers.map((offer) => (
            <li key={offer.title} className="flex flex-col gap-5 rounded-2xl border border-line bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold tracking-tight">{offer.title}</h2>
              <p className="leading-relaxed text-ink-soft">{offer.description}</p>
              <ul className="mt-auto space-y-2 border-t border-line pt-4 text-sm leading-relaxed">
                {offer.topics.map((topic) => (
                  <li key={topic} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-0.5 w-3 flex-none bg-orange" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <section className="bg-ink text-paper">
        <div className="gutter mx-auto flex max-w-6xl flex-col items-start gap-6 py-16 sm:py-20">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Tell me what you have in mind</h2>
          <p className="max-w-xl text-lg text-paper/70">{workWithMe.contact}</p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Working together")}`}
            className="rounded-full bg-orange px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Email me
          </a>
        </div>
      </section>
    </main>
  );
}
