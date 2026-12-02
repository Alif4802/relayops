"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  deliveryWindow,
  edgeRegions,
  webhookEvents,
  type JsonValue,
  type WebhookEvent,
} from "../data/relayops";

interface ReplayRecord {
  attempt: number;
  latencyMs: number;
  at: string;
  region: string;
}

const REPLAY_DELAY_MS = 400;
const initialSelectedId = webhookEvents.find((e) => e.status === 500)?.id ?? webhookEvents[0].id;
const formatMs = (ms: number) => `${ms.toLocaleString("en-US")}ms`;
const shortEndpoint = (url: string) => url.replace(/^https?:\/\//, "");

export default function EventInspector() {
  const [events, setEvents] = useState<WebhookEvent[]>(webhookEvents);
  const [selectedId, setSelectedId] = useState<string>(initialSelectedId);
  const [replayingId, setReplayingId] = useState<string | null>(null);
  const [replays, setReplays] = useState<Record<string, ReplayRecord[]>>({});
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const okCount = events.filter((e) => e.status === 200).length;
  const total = deliveryWindow.baselineDelivered + events.length;
  const delivered = deliveryWindow.baselineDelivered + okCount;
  const rate = ((delivered / total) * 100).toFixed(2);
  const failedCount = events.length - okCount;
  const selected = events.find((e) => e.id === selectedId) ?? events[0];

  const replay = (id: string) => {
    if (replayingId) return;
    setReplayingId(id);
    const t = setTimeout(() => {
      timers.current.delete(t);
      const latencyMs = 18 + Math.floor(Math.random() * 40);
      const region = edgeRegions[Math.floor(Math.random() * edgeRegions.length)].code;
      const at = `${new Date().toISOString().slice(11, 19)} UTC`;
      setEvents((prev) =>
        prev.map((e) =>
          e.id === id ? { ...e, status: 200, latencyMs, attempts: e.attempts + 1, error: undefined } : e,
        ),
      );
      setReplays((prev) => {
        const list = prev[id] ?? [];
        return { ...prev, [id]: [...list, { attempt: list.length + 1, latencyMs, at, region }] };
      });
      setReplayingId(null);
    }, REPLAY_DELAY_MS);
    timers.current.add(t);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
    setEvents(webhookEvents);
    setSelectedId(initialSelectedId);
    setReplays({});
    setReplayingId(null);
  };

  return (
    <div
      id="inspector"
      className="relative overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-ok motion-safe:animate-pulse-dot" />
            <span className="relative inline-flex size-2 rounded-full bg-ok" />
          </span>
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink">Live</span>
          <span className="hidden truncate font-mono text-xs text-faint sm:inline">in.relayops.dev/r/acme-prod</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2" aria-live="polite">
            <span className="hidden text-xs text-muted sm:inline">Delivery rate</span>
            <span className={`font-mono text-sm font-medium tabular-nums ${failedCount === 0 ? "text-ok" : "text-ink"}`}>
              {rate}%
            </span>
            <span className="font-mono text-[11px] tabular-nums text-faint">
              {delivered}/{total} · {deliveryWindow.label}
            </span>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line px-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" />
              <path d="M2.5 2.5v3h3" />
            </svg>
            Reset demo
          </button>
        </div>
      </div>

      <div className="grid lg:h-[540px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[minmax(0,1fr)]">
        {/* Event list */}
        <div className="flex min-h-0 flex-col border-b border-line lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between px-4 py-2.5 sm:px-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Events</span>
            <span className="font-mono text-[11px] text-faint">
              <span className="text-ok">{okCount} ok</span> · <span className={failedCount ? "text-fail" : ""}>{failedCount} failed</span>
            </span>
          </div>
          <ul className="scrollbar-thin min-h-0 flex-1 overflow-y-auto border-t border-line">
            {events.map((event) => {
              const isSelected = event.id === selected.id;
              const isReplaying = replayingId === event.id;
              return (
                <li key={event.id} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setSelectedId(event.id)}
                    aria-current={isSelected ? "true" : undefined}
                    className={`relative grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-4 py-3 text-left transition-colors sm:px-5 ${
                      isSelected ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    {isSelected ? <span className="absolute inset-y-0 left-0 w-0.5 bg-accent" /> : null}
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className={`size-1.5 shrink-0 rounded-full ${event.status === 200 ? "bg-ok" : "bg-fail"}`} />
                      <span className="truncate font-mono text-[13px] text-ink">{event.type}</span>
                    </span>
                    <StatusBadge status={event.status} pending={isReplaying} />
                    <span className="truncate pl-4 font-mono text-[11px] text-faint">{shortEndpoint(event.endpoint)}</span>
                    <span className="text-right font-mono text-[11px] tabular-nums text-muted">{formatMs(event.latencyMs)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Detail pane */}
        <EventDetail
          key={selected.id}
          event={selected}
          replays={replays[selected.id] ?? []}
          isReplaying={replayingId === selected.id}
          replayLocked={replayingId !== null}
          onReplay={() => replay(selected.id)}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status, pending }: { status: 200 | 500; pending: boolean }) {
  if (pending) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[11px] text-accent-soft">
        <span className="size-2.5 animate-spin rounded-full border-[1.5px] border-current border-r-transparent" />
        RETRY
      </span>
    );
  }
  return status === 200 ? (
    <span className="rounded-md border border-ok/25 bg-ok/10 px-1.5 py-0.5 font-mono text-[11px] text-ok">200 OK</span>
  ) : (
    <span className="rounded-md border border-fail/30 bg-fail/10 px-1.5 py-0.5 font-mono text-[11px] text-fail">500 ERR</span>
  );
}

function EventDetail({
  event,
  replays,
  isReplaying,
  replayLocked,
  onReplay,
}: {
  event: WebhookEvent;
  replays: ReplayRecord[];
  isReplaying: boolean;
  replayLocked: boolean;
  onReplay: () => void;
}) {
  const meta: [string, string][] = [
    ["Event", event.id],
    ["Source", event.source],
    ["Received", event.timestamp],
    ["Attempts", String(event.attempts)],
  ];

  return (
    <div className="scrollbar-thin flex min-h-0 min-w-0 flex-col gap-5 overflow-y-auto p-4 animate-fade-up sm:p-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="shrink-0 rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[11px] font-medium text-accent-soft">
          {event.method}
        </span>
        <code className="truncate font-mono text-[13px] text-ink">{event.endpoint}</code>
        <span className="ml-auto shrink-0">
          <StatusBadge status={event.status} pending={isReplaying} />
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        {meta.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-[11px] text-faint">{k}</dt>
            <dd className="truncate font-mono text-xs text-muted">{v}</dd>
          </div>
        ))}
      </dl>

      {event.status === 500 ? (
        <div className="rounded-xl border border-fail/25 bg-fail/[0.06] p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">
                Delivery failed after {event.attempts} automatic retries
              </p>
              <p className="mt-1 break-words font-mono text-xs leading-relaxed text-fail/90">{event.error}</p>
            </div>
            <button
              type="button"
              onClick={onReplay}
              disabled={replayLocked}
              className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors hover:bg-[#5558e8] disabled:cursor-wait disabled:opacity-80"
            >
              {isReplaying ? (
                <>
                  <span className="size-3.5 animate-spin rounded-full border-[1.5px] border-white border-r-transparent" />
                  Replaying…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13.5 8a5.5 5.5 0 1 1-1.7-4" />
                    <path d="M13.5 2.5v3h-3" />
                  </svg>
                  Replay event
                </>
              )}
            </button>
          </div>
        </div>
      ) : null}

      {replays.length > 0 ? (
        <ul className="grid gap-2" aria-live="polite">
          {replays.map((r) => (
            <li
              key={r.attempt}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-ok/20 bg-ok/[0.06] px-3 py-2 font-mono text-xs animate-fade-up"
            >
              <span className="text-ok">↻ Replay #{r.attempt}</span>
              <span className="text-ink">200 OK in {r.latencyMs}ms</span>
              <span className="text-faint">via {r.region}</span>
              <span className="text-faint sm:ml-auto">{r.at}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <section>
        <h3 className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Headers</h3>
        <dl className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-canvas/60">
          {Object.entries(event.headers).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-3 px-3 py-1.5 font-mono text-[11.5px]">
              <dt className="truncate text-muted">{k}</dt>
              <dd className="truncate text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="min-w-0">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Payload</h3>
          <span className="font-mono text-[11px] text-faint">application/json</span>
        </div>
        <pre className="scrollbar-thin max-h-72 overflow-auto rounded-xl border border-line bg-canvas/60 p-3 font-mono text-[12px] leading-[1.65]">
          <JsonView value={event.payload} />
        </pre>
      </section>
    </div>
  );
}

const TOKEN_RE =
  /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;

export function JsonView({ value }: { value: JsonValue }) {
  const json = JSON.stringify(value, null, 2);
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of json.matchAll(TOKEN_RE)) {
    const index = m.index ?? 0;
    if (index > last) out.push(<span key={i++} className="text-faint">{json.slice(last, index)}</span>);
    if (m[1] && m[2]) {
      out.push(<span key={i++} className="text-accent-soft">{m[1]}</span>);
      out.push(<span key={i++} className="text-faint">{m[2]}</span>);
    } else if (m[1]) {
      out.push(<span key={i++} className="text-[#E5C07B]">{m[1]}</span>);
    } else if (m[3]) {
      out.push(<span key={i++} className="text-[#F472B6]">{m[3]}</span>);
    } else if (m[4]) {
      out.push(<span key={i++} className="text-[#7DD3FC]">{m[4]}</span>);
    }
    last = index + m[0].length;
  }
  if (last < json.length) out.push(<span key={i++} className="text-faint">{json.slice(last)}</span>);
  return <code>{out}</code>;
}
