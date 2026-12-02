"use client";

import { useState } from "react";
import { pricingTiers } from "../data/relayops";
import { useDemoModal } from "./DemoModal";

type Billing = "monthly" | "annual";
const ANNUAL_DISCOUNT = 0.2;

export default function PricingSection() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const { open } = useDemoModal();
  const isAnnual = billing === "annual";

  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">Pricing</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-[2.75rem] sm:leading-[1.08]">
            Priced on events, not seats.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Every plan includes replay, signature verification, and the full inspector. 14-day free trial.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Billing period"
          className="inline-flex w-fit shrink-0 rounded-full border border-line bg-surface p-1"
        >
          {(["monthly", "annual"] as const).map((b) => {
            const checked = billing === b;
            return (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => setBilling(b)}
                className={`inline-flex h-8 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors ${
                  checked ? "bg-white/[0.08] text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {b === "monthly" ? "Monthly" : "Annual"}
                {b === "annual" ? (
                  <span className="rounded-full bg-ok/15 px-1.5 py-px font-mono text-[10px] text-ok">-20%</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {pricingTiers.map((tier) => {
          const price =
            tier.monthly === null ? null : isAnnual ? Math.round(tier.monthly * (1 - ANNUAL_DISCOUNT)) : tier.monthly;
          return (
            <article
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 ${
                tier.highlighted
                  ? "border-accent/50 bg-surface shadow-[0_0_0_1px_rgba(99,102,241,0.15),0_30px_80px_-30px_rgba(99,102,241,0.35)]"
                  : "border-line bg-surface/60"
              }`}
            >
              {tier.highlighted ? (
                <span className="absolute -top-px right-6 rounded-b-md bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                  Most popular
                </span>
              ) : null}

              <h3 className="text-base font-semibold tracking-[-0.015em]">{tier.name}</h3>
              <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-muted">{tier.blurb}</p>

              <div className="mt-6 flex items-baseline gap-2">
                {price === null ? (
                  <span className="text-4xl font-semibold tracking-[-0.04em]">Custom</span>
                ) : (
                  <>
                    <span key={billing} className="font-mono text-4xl font-medium tracking-[-0.04em] tabular-nums animate-fade-up">
                      ${price}
                    </span>
                    {isAnnual && tier.monthly !== null ? (
                      <span className="font-mono text-sm text-faint line-through">${tier.monthly}</span>
                    ) : null}
                    <span className="text-sm text-muted">/ mo</span>
                  </>
                )}
              </div>
              <p className="mt-1.5 h-5 font-mono text-[11px] text-faint">
                {price === null
                  ? "Annual contract · volume pricing"
                  : isAnnual
                    ? `$${(price * 12).toLocaleString("en-US")} billed yearly`
                    : "billed monthly"}
              </p>

              <button
                type="button"
                onClick={open}
                className={`mt-6 inline-flex h-10 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  tier.highlighted
                    ? "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-[#5558e8]"
                    : "border border-line-strong text-ink hover:bg-white/5"
                }`}
              >
                {tier.cta}
              </button>

              <div className="mt-7 border-t border-line pt-6">
                <p className="font-mono text-xs text-ink">{tier.quota}</p>
                <ul className="mt-4 grid gap-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted">
                      <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-accent-soft" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 8.5l3 3 6-7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
