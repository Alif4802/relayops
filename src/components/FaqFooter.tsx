"use client";

import { useId, useState } from "react";
import { faqs, navLinks } from "../data/relayops";
import { BookDemoButton } from "./DemoModal";
import { Logo } from "./Navbar";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-[2.75rem] sm:leading-[1.08]">
            Technical questions, straight answers.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Still deciding? Bring a failing webhook to a demo and we will replay it live.
          </p>
          <BookDemoButton variant="secondary" className="mt-6" />
        </div>

        <ul className="border-t border-line">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li key={item.q} className="border-b border-line">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-start gap-4 py-5 text-left"
                  >
                    <span className="mt-0.5 font-mono text-xs tabular-nums text-faint">0{i + 1}</span>
                    <span className={`flex-1 text-[15px] font-medium tracking-[-0.01em] transition-colors ${isOpen ? "text-ink" : "text-muted hover:text-ink"}`}>
                      {item.q}
                    </span>
                    <span className="relative mt-1.5 size-3 shrink-0 text-muted" aria-hidden="true">
                      <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                      <span
                        className={`absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current transition-transform duration-300 ${
                          isOpen ? "rotate-0" : "rotate-90"
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-8 pb-6 pl-8 text-sm leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Logo />
          <span
            role="status"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-ok/20 bg-ok/[0.06] px-3 py-1 font-mono text-[11px] text-ok"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-ok motion-safe:animate-pulse-dot" />
              <span className="relative inline-flex size-1.5 rounded-full bg-ok" />
            </span>
            All systems operational
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
          <span className="font-mono text-[11px] text-faint">© 2026 RelayOps, Inc.</span>
        </nav>
      </div>
    </footer>
  );
}
