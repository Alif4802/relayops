"use client";

import { useState, type KeyboardEvent } from "react";
import { workflowSteps, type LineTone } from "../data/relayops";

const toneClass: Record<LineTone, string> = {
  prompt: "text-ink",
  default: "text-ink",
  muted: "text-faint",
  ok: "text-ok",
  fail: "text-fail",
  accent: "text-accent-soft",
};

export default function WorkflowSection() {
  const [active, setActive] = useState(0);
  const step = workflowSteps[active];
  const next = workflowSteps[(active + 1) % workflowSteps.length];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const target = (active + dir + workflowSteps.length) % workflowSteps.length;
    setActive(target);
    document.getElementById(`wf-tab-${workflowSteps[target].id}`)?.focus();
  };

  return (
    <section id="workflow" className="border-y border-line bg-[#0a0f1c]">
      <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">Workflow</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-[2.75rem] sm:leading-[1.08]">
            From silent failure to delivered in three steps.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <div role="tablist" aria-label="Workflow steps" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid content-start gap-2">
            {workflowSteps.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  id={`wf-tab-${s.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="wf-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2 rounded-xl border p-4 text-left transition-colors sm:p-5 ${
                    isActive
                      ? "border-line-strong bg-surface"
                      : "border-transparent hover:border-line hover:bg-white/[0.015]"
                  }`}
                >
                  <span className={`font-mono text-sm tabular-nums ${isActive ? "text-accent-soft" : "text-faint"}`}>{s.id}</span>
                  <span>
                    <span className={`block text-base font-medium tracking-[-0.015em] ${isActive ? "text-ink" : "text-muted group-hover:text-ink"}`}>
                      {s.title}
                    </span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-1.5 text-sm leading-relaxed text-muted">{s.summary}</span>
                      </span>
                    </span>
                  </span>
                  {isActive ? <span className="absolute top-4 bottom-4 left-0 w-0.5 rounded-full bg-accent sm:top-5 sm:bottom-5" /> : null}
                </button>
              );
            })}
          </div>

          <div
            id="wf-panel"
            role="tabpanel"
            aria-labelledby={`wf-tab-${step.id}`}
            className="overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
              <span className="flex items-center gap-2 font-mono text-[11px] text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                relayops — {step.filename}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-faint">
                step {step.id} / 0{workflowSteps.length}
              </span>
            </div>

            <pre
              key={step.id}
              className="scrollbar-thin min-h-[264px] overflow-x-auto px-4 py-5 font-mono text-[12px] leading-[1.85] animate-fade-up sm:px-5 sm:text-[12.5px]"
            >
              <code>
                {step.lines.map((line, i) => (
                  <span key={i} className={`block whitespace-pre ${toneClass[line.tone]}`}>
                    {line.text || " "}
                  </span>
                ))}
              </code>
            </pre>

            <div className="flex items-center justify-between border-t border-line px-4 py-3 sm:px-5">
              <div className="flex gap-1.5" aria-hidden="true">
                {workflowSteps.map((s, i) => (
                  <span key={s.id} className={`h-1 rounded-full transition-all ${i === active ? "w-6 bg-accent" : "w-2 bg-white/10"}`} />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActive((active + 1) % workflowSteps.length)}
                className="text-[13px] text-muted transition-colors hover:text-ink"
              >
                {active === workflowSteps.length - 1 ? "Start over" : `Next: ${next.title}`} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
