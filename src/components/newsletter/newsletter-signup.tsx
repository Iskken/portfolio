import { newsletter } from "@/lib/site";

/** Plain form that posts to Buttondown, which emails a confirmation link. Hidden until a username is set. */
export function NewsletterSignup({ className = "" }: { className?: string }) {
  if (!newsletter.buttondownUsername) return null;

  return (
    <div className={`grid gap-6 rounded-2xl border border-line bg-card p-6 sm:p-8 md:grid-cols-2 md:items-center ${className}`}>
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">{newsletter.title}</h2>
        <p className="leading-relaxed text-ink-soft">{newsletter.description}</p>
      </div>
      <form
        action={`https://buttondown.com/api/emails/embed-subscribe/${newsletter.buttondownUsername}`}
        method="post"
        target="_blank"
        className="space-y-3"
      >
        <label htmlFor="newsletter-email" className="block text-sm font-semibold">
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="min-w-0 flex-1 rounded-full border border-line bg-white px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          />
          <button
            type="submit"
            className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Subscribe
          </button>
        </div>
        <p className="text-sm text-ink-soft">{newsletter.note}</p>
      </form>
    </div>
  );
}
