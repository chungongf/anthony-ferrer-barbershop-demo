"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/" || pathname === "";
  }
  return pathname === href || pathname === href.replace(/\/$/, "");
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brass/15 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="min-h-11 min-w-0 py-1">
          <span className="block font-display text-lg leading-tight text-cream sm:text-xl">
            {SITE.name}
          </span>
          <span className="block text-[0.7rem] uppercase tracking-[0.18em] text-brass">
            Clermont, FL
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex min-h-11 items-center px-3 text-sm transition-colors ${
                isActive(pathname, link.href)
                  ? "text-brass"
                  : "text-cream/80 hover:text-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneTel}
            className="hidden min-h-11 items-center rounded-sm border border-brass/50 px-3 text-sm font-semibold text-brass hover:bg-cream/5 sm:inline-flex"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.phoneTel}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-brass/50 px-3 text-sm font-semibold text-brass sm:hidden"
            aria-label={`Call ${SITE.phoneDisplay}`}
          >
            Call
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-cream/20 px-3 text-sm text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-brass/15 bg-charcoal px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex min-h-11 items-center text-base ${
                    isActive(pathname, link.href) ? "text-brass" : "text-cream"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
