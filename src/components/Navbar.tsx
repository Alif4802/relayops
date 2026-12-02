"use client";

import { useState } from "react";
import { navLinks } from "../data/relayops";
import { BookDemoButton } from "./DemoModal";

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="RelayOps home">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#6366F1" />
        <path d="M6.5 16.5V11a3 3 0 0 1 3-3H16" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M13.5 5.5 16 8l-2.5 2.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16.5" cy="16" r="1.75" fill="#fff" />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">RelayOps</span>
    </a>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/70 backdrop-blur-xl supports-[backdrop-filter]:bg-canvas/60">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-[13px] text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#pricing" className="hidden px-3 text-[13px] text-muted transition-colors hover:text-ink sm:inline">
            Sign in
          </a>
          <BookDemoButton variant="compact" />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid size-8 place-items-center rounded-md border border-line text-muted transition-colors hover:text-ink md:hidden"
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {menuOpen ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 5h11M2.5 11h11" />}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <ul id="mobile-nav" className="border-t border-line px-5 py-2 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3 text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
                <span className="font-mono text-[11px] text-faint">{link.href}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
