"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Kalpak } from "@/components/brand/kalpak";
import { navigation, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="gutter mx-auto flex h-16 max-w-6xl items-center justify-between gap-4"
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
        >
          <Kalpak className="h-8 w-7 -rotate-6" />
          <span>{site.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-orange"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.cvUrl}
            target="_blank"
            rel="noopener"
            className="ml-3 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            CV
          </a>
        </div>

        <button
          type="button"
          className="rounded-md p-2 md:hidden focus-visible:outline-2 focus-visible:outline-orange"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-ink transition-transform" style={{ transform: open ? "translateY(4px) rotate(45deg)" : undefined }} />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink transition-transform" style={{ transform: open ? "translateY(-4px) rotate(-45deg)" : undefined }} />
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="gutter border-t border-line bg-paper pb-5 pt-2 md:hidden">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg font-medium"
            >
              {item.label}
            </Link>
          ))}
          <a href={site.cvUrl} target="_blank" rel="noopener" className="mt-2 inline-block rounded-full bg-ink px-5 py-2.5 font-semibold text-paper">
            Download CV
          </a>
        </div>
      ) : null}

      {/* Thin orange rail: echoes the home page's ceiling rail on every other page */}
      {!isHome ? <div aria-hidden className="h-1 bg-orange" /> : null}
    </header>
  );
}
