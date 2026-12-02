import BentoGrid from "../components/BentoGrid";
import { BookDemoButton, DemoModalProvider } from "../components/DemoModal";
import EventInspector from "../components/EventInspector";
import { FaqSection, SiteFooter } from "../components/FaqFooter";
import Navbar from "../components/Navbar";
import PricingSection from "../components/PricingSection";
import WorkflowSection from "../components/WorkflowSection";

const stats = [
  { value: "4.2B", label: "events relayed / mo" },
  { value: "99.995%", label: "delivery success" },
  { value: "21ms", label: "p50 edge overhead" },
  { value: "18", label: "edge regions" },
];

export default function Home() {
  return (
    <DemoModalProvider>
      <Navbar />
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]"
          />
          <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 font-mono text-[11px] text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                v2.4 — Webhook Reliability
              </span>
              <h1 className="mt-7 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.05em] sm:text-6xl lg:text-[5.25rem]">
                Every event.
                <br />
                <span className="text-white/45">Delivered.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                RelayOps captures every webhook at the edge, flags failures the second they happen, and replays them in one click.
              </p>
              <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <BookDemoButton />
                <a
                  href="#inspector"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-white/[0.02] px-5 text-sm font-medium tracking-tight text-ink transition-colors hover:bg-white/[0.05]"
                >
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full rounded-full bg-ok motion-safe:animate-pulse-dot" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-ok" />
                  </span>
                  Inspect Live Stream
                </a>
              </div>
            </div>

            <div className="mt-16 sm:mt-20">
              <EventInspector />
              <p className="mt-4 text-center font-mono text-[11px] text-faint">
                Interactive demo · select a failed event and replay it
              </p>
            </div>

            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-canvas px-5 py-6 sm:px-6">
                  <dt className="text-xs text-faint">{s.label}</dt>
                  <dd className="mt-1 font-mono text-2xl font-medium tracking-[-0.03em] text-ink tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <BentoGrid />
        <WorkflowSection />
        <PricingSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </DemoModalProvider>
  );
}
