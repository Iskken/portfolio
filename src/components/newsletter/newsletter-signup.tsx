"use client";

import { useId, useState } from "react";

import { newsletter } from "@/lib/site";

/**
 * Posts to Buttondown, which emails a confirmation link. Hidden until a username is set.
 *
 * Buttondown asks for a plain HTML form post (not fetch), so the form posts into a hidden
 * iframe: the visitor stays on the page and sees a "check your email" note instead.
 */
export function NewsletterSignup({ className = "" }: { className?: string }) {
  const frameName = `buttondown-${useId().replace(/:/g, "")}`;
  const [email, setEmail] = useState<string | null>(null);

  if (!newsletter.buttondownUsername) return null;

  return (
    <div className={`grid gap-6 rounded-2xl border border-line bg-card p-6 sm:p-8 md:grid-cols-2 md:items-center ${className}`}>
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">{newsletter.title}</h2>
        <p className="leading-relaxed text-ink-soft">{newsletter.description}</p>
      </div>

      {/* The form stays mounted after submit so the browser can finish sending it */}
      <form
        action={`https://buttondown.com/api/emails/embed-subscribe/${newsletter.buttondownUsername}`}
        method="post"
        target={frameName}
        onSubmit={(e) => setEmail(new FormData(e.currentTarget).get("email") as string)}
        className={email ? "hidden" : "space-y-3"}
      >
        <label htmlFor={`${frameName}-email`} className="block text-sm font-semibold">
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={`${frameName}-email`}
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="min-w-0 flex-1 rounded-full border border-line bg-white px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          />
          <input type="hidden" name="embed" value="1" />
          <button
            type="submit"
            className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Subscribe
          </button>
        </div>
        <p className="text-sm text-ink-soft">{newsletter.note}</p>
      </form>

      {email ? (
        <div role="status" className="space-y-2 rounded-xl border-l-4 border-orange bg-paper p-5">
          <p className="font-semibold">Check your email to confirm.</p>
          <p className="text-sm leading-relaxed text-ink-soft">
            A confirmation link is on its way to <span className="font-medium text-ink">{email}</span>. If it
            hasn&apos;t arrived in a few minutes, check your spam folder or{" "}
            <a
              href={`https://buttondown.com/${newsletter.buttondownUsername}`}
              target="_blank"
              rel="noopener"
              className="underline decoration-orange/60 decoration-2 hover:text-orange-deep"
            >
              subscribe on Buttondown
            </a>
            .
          </p>
        </div>
      ) : null}

      <iframe name={frameName} title="Newsletter signup" hidden tabIndex={-1} />
    </div>
  );
}
