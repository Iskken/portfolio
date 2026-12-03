import Link from "next/link";

import { Kalpak } from "@/components/brand/kalpak";

export default function NotFound() {
  return (
    <main className="gutter mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center gap-6 py-20">
      <Kalpak className="h-16 w-14 -rotate-12" />
      <p className="eyebrow">404</p>
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">This page doesn&apos;t exist.</h1>
      <p className="max-w-md text-lg text-ink-soft">The link may be out of date. The work is still on the home page.</p>
      <Link href="/" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-orange">
        Back to home
      </Link>
    </main>
  );
}
