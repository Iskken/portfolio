"use client";

import { useId, useRef, useState, type FormEvent } from "react";

import { newsletter } from "@/lib/site";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; email: string } | { kind: "error"; message: string };

/**
 * Sends the address to /api/subscribe, which adds it in Buttondown and returns the real result.
 * Buttondown then emails a confirmation link. If the API key is not set up yet, or JavaScript is
 * off, the form posts straight to Buttondown instead. Hidden until a username is set.
 */
export function NewsletterSignup({ className = "" }: { className?: string }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<State>({ kind: "idle" });

  if (!newsletter.buttondownUsername) return null;
  const buttondownPage = `https://buttondown.com/${newsletter.buttondownUsername}`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) return setState({ kind: "sent", email });
      const data = await res.json().catch(() => ({}));
      if (data.code === "not_configured") return formRef.current?.submit();
      setState({ kind: "error", message: data.message ?? "Something went wrong. Please try again." });
    } catch {
      setState({ kind: "error", message: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  return (
    <div className={`grid gap-6 rounded-2xl border border-line bg-card p-6 sm:p-8 md:grid-cols-2 md:items-center ${className}`}>
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">{newsletter.title}</h2>
        <p className="leading-relaxed text-ink-soft">{newsletter.description}</p>
      </div>

      {state.kind === "sent" ? (
        <div role="status" className="space-y-2 rounded-xl border-l-4 border-orange bg-paper p-5">
          <p className="font-semibold">Check your email to confirm.</p>
          <p className="text-sm leading-relaxed text-ink-soft">
            A confirmation link is on its way to <span className="font-medium text-ink">{state.email}</span>. If it
            hasn&apos;t arrived in a few minutes, check your spam folder.
          </p>
        </div>
      ) : (
        <form
          ref={formRef}
          action={`https://buttondown.com/api/emails/embed-subscribe/${newsletter.buttondownUsername}`}
          method="post"
          onSubmit={onSubmit}
          className="space-y-3"
        >
          <label htmlFor={`${id}-email`} className="block text-sm font-semibold">
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id={`${id}-email`}
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              aria-describedby={`${id}-note`}
              className="min-w-0 flex-1 rounded-full border border-line bg-white px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            />
            <input type="hidden" name="embed" value="1" />
            <button
              type="submit"
              disabled={state.kind === "sending"}
              className="rounded-full bg-ink px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:opacity-60"
            >
              {state.kind === "sending" ? "Subscribing…" : "Subscribe"}
            </button>
          </div>
          <p id={`${id}-note`} role={state.kind === "error" ? "alert" : undefined} className={`text-sm ${state.kind === "error" ? "text-red" : "text-ink-soft"}`}>
            {state.kind === "error" ? (
              <>
                {state.message}{" "}
                <a href={buttondownPage} target="_blank" rel="noopener" className="underline decoration-2">
                  Subscribe on Buttondown
                </a>
              </>
            ) : (
              newsletter.note
            )}
          </p>
        </form>
      )}
    </div>
  );
}
