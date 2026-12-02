import type { ComponentType } from "react";
import { bentoItems, edgeRegions, type BentoId } from "../data/relayops";

const spanClass: Record<BentoId, string> = {
  stream: "md:col-span-2 lg:col-span-4",
  replay: "lg:col-span-2",
  inspect: "lg:col-span-2",
  edge: "md:col-span-2 lg:col-span-4",
};

const streamRows = [
  { t: "14:36:02.118", s: 200, e: "payment.completed", ms: 41 },
  { t: "14:36:01.904", s: 200, e: "customer.updated", ms: 23 },
  { t: "14:36:01.377", s: 500, e: "order.updated", ms: 1284 },
  { t: "14:36:00.952", s: 200, e: "invoice.paid", ms: 36 },
  { t: "14:36:00.410", s: 200, e: "subscription.renewed", ms: 52 },
  { t: "14:35:59.886", s: 200, e: "charge.refunded", ms: 29 },
  { t: "14:35:59.231", s: 200, e: "checkout.completed", ms: 33 },
] as const;

function StreamVisual() {
  const rows = [...streamRows, ...streamRows];
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px]">
        <span className="flex items-center gap-2 text-muted">
          <span className="size-1.5 rounded-full bg-ok" />
          stream · all sources
        </span>
        <span className="text-faint">1,284 ev/s</span>
      </div>
      <div className="relative h-[176px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
        <ul className="motion-safe:animate-stream" aria-hidden="true">
          {rows.map((r, i) => (
            <li
              key={i}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)_4rem] items-center sm:grid-cols-[6.5rem_3rem_minmax(0,1fr)_4rem] gap-3 px-4 py-[7px] font-mono text-[11.5px]"
            >
              <span className="hidden text-faint sm:block">{r.t}</span>
              <span className={r.s === 200 ? "text-ok" : "text-fail"}>{r.s}</span>
              <span className="truncate text-ink">{r.e}</span>
              <span className="text-right tabular-nums text-muted">{r.ms.toLocaleString("en-US")}ms</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ReplayVisual() {
  const timeline = [
    { label: "auto #1", tone: "bg-fail" },
    { label: "auto #2", tone: "bg-fail" },
    { label: "auto #3", tone: "bg-fail" },
    { label: "replay", tone: "bg-ok" },
  ];
  return (
    <div className="flex flex-1 flex-col justify-between gap-5 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[12px] text-ink">payout.failed</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px]">
          <span className="rounded border border-fail/30 bg-fail/10 px-1.5 py-0.5 text-fail line-through decoration-fail/60">500</span>
          <span className="text-faint">→</span>
          <span className="rounded border border-ok/25 bg-ok/10 px-1.5 py-0.5 text-ok">200</span>
        </span>
      </div>
      <ol className="relative grid grid-cols-4">
        <span className="absolute top-[5px] right-[12.5%] left-[12.5%] h-px bg-line-strong" />
        {timeline.map((s) => (
          <li key={s.label} className="relative flex flex-col items-center gap-2">
            <span className={`size-[11px] rounded-full border-2 border-canvas ${s.tone}`} />
            <span className="font-mono text-[10px] text-faint">{s.label}</span>
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between rounded-lg border border-accent/30 bg-accent/10 px-3 py-2">
        <span className="text-[12px] font-medium text-accent-soft">Replay event</span>
        <kbd className="rounded border border-accent/30 px-1.5 font-mono text-[10px] text-accent-soft">R</kbd>
      </div>
    </div>
  );
}

function InspectVisual() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-mono text-[11px]">
        <span className="text-accent-soft">$</span>
        <span className="truncate text-muted">.data.object.amount &gt; 10000</span>
        <span className="ml-auto shrink-0 text-faint">3 hits</span>
      </div>
      <pre className="px-4 py-3 font-mono text-[11.5px] leading-[1.75]">
        <code>
          <span className="text-faint">{"{"}</span>
          {"\n  "}
          <span className="text-accent-soft">&quot;amount&quot;</span>
          <span className="text-faint">: </span>
          <span className="text-[#7DD3FC]">482050</span>
          <span className="text-faint">,</span>
          {"\n  "}
          <span className="text-accent-soft">&quot;currency&quot;</span>
          <span className="text-faint">: </span>
          <span className="text-[#E5C07B]">&quot;usd&quot;</span>
          <span className="text-faint">,</span>
          {"\n"}
          <span className="-mx-4 block bg-fail/[0.08] px-4">
            {"  "}
            <span className="text-accent-soft">&quot;destination&quot;</span>
            <span className="text-faint">: </span>
            <span className="text-[#E5C07B]">&quot;ba_••••4417&quot;</span>
            <span className="ml-2 font-sans text-[10px] text-fail">redacted</span>
          </span>
          <span className="text-faint">{"}"}</span>
        </code>
      </pre>
    </div>
  );
}

function EdgeVisual() {
  const budget = 50;
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-stretch sm:gap-6">
      <div className="flex shrink-0 flex-row gap-6 sm:w-32 sm:flex-col sm:justify-between sm:gap-0 sm:border-r sm:border-line sm:pr-6">
        <div>
          <div className="font-mono text-2xl font-medium tracking-tight text-ink">21ms</div>
          <div className="text-[11px] text-faint">p50 overhead</div>
        </div>
        <div>
          <div className="font-mono text-2xl font-medium tracking-tight text-ink">44ms</div>
          <div className="text-[11px] text-faint">p99 overhead</div>
        </div>
      </div>
      <ul className="relative grid flex-1 content-center gap-2.5">
        {edgeRegions.map((r) => (
          <li key={r.code} className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-3 font-mono text-[11px]">
            <span className="text-muted">{r.code}</span>
            <span className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-accent"
                style={{ width: `${(r.p50 / budget) * 100}%`, opacity: 0.55 + (1 - r.p50 / budget) * 0.45 }}
              />
            </span>
            <span className="text-right tabular-nums text-ink">{r.p50}ms</span>
          </li>
        ))}
        <li className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] gap-3 font-mono text-[10px] text-faint">
          <span />
          <span className="flex justify-between">
            <span>0</span>
            <span>budget 50ms</span>
          </span>
          <span />
        </li>
      </ul>
    </div>
  );
}

const visuals: Record<BentoId, ComponentType> = {
  stream: StreamVisual,
  replay: ReplayVisual,
  inspect: InspectVisual,
  edge: EdgeVisual,
};

export default function BentoGrid() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">Features</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-[2.75rem] sm:leading-[1.08]">
          The delivery layer your webhooks were missing.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Observe, debug, and recover every event from one console, without touching your handlers.
        </p>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {bentoItems.map((item) => {
          const Visual = visuals[item.id];
          return (
            <article
              key={item.id}
              className={`group flex flex-col rounded-2xl border border-line bg-surface p-2 transition-colors hover:border-line-strong ${spanClass[item.id]}`}
            >
              <div className="flex min-h-[220px] flex-col overflow-hidden rounded-xl border border-line bg-canvas/70">
                <Visual />
              </div>
              <div className="px-4 pt-5 pb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{item.kicker}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
