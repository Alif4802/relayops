"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

interface DemoModalContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function useDemoModal(): DemoModalContextValue {
  const ctx = useContext(DemoModalContext);
  if (!ctx) throw new Error("useDemoModal must be used inside <DemoModalProvider>");
  return ctx;
}

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <DemoModalContext.Provider value={value}>
      {children}
      {/* Mounting only while open resets form state on every close. */}
      {isOpen ? <DemoDialog onClose={close} /> : null}
    </DemoModalContext.Provider>
  );
}

type ButtonVariant = "primary" | "secondary" | "compact";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "h-11 px-5 text-sm bg-accent text-white hover:bg-[#5558e8] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
  secondary:
    "h-11 px-5 text-sm border border-line-strong bg-white/[0.02] text-ink hover:bg-white/[0.05]",
  compact:
    "h-8 px-3 text-[13px] bg-accent text-white hover:bg-[#5558e8] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
};

export function BookDemoButton({
  label = "Book Demo",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: ButtonVariant;
  className?: string;
}) {
  const { open } = useDemoModal();
  return (
    <button
      type="button"
      onClick={open}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-colors ${variantClass[variant]} ${className}`}
    >
      {label}
    </button>
  );
}

type SubmitState = "idle" | "submitting" | "success";

const fieldClass =
  "h-10 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink placeholder:text-faint transition-colors focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20";

function DemoDialog({ onClose }: { onClose: () => void }) {
  const [state, setState] = useState<SubmitState>("idle");
  const [email, setEmail] = useState("");
  const [reference, setReference] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const titleId = useId();

  useEffect(() => {
    const returnFocusTo = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const pending = timer;
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      if (pending.current) clearTimeout(pending.current);
      returnFocusTo?.focus();
    };
  }, [onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state !== "idle") return;
    const data = new FormData(e.currentTarget);
    setEmail(String(data.get("email") ?? ""));
    setReference(`dmo_${Math.random().toString(36).slice(2, 8)}`);
    setState("submitting");
    timer.current = setTimeout(() => setState("success"), 700);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#03060c]/75 backdrop-blur-sm animate-fade-up"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md rounded-t-2xl border border-line bg-surface shadow-2xl shadow-black/50 animate-fade-up sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {state === "success" ? "Confirmed" : "Book a demo"}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        {state === "success" ? (
          <div className="px-6 py-8 text-center">
            <div className="mx-auto grid size-11 place-items-center rounded-full border border-ok/30 bg-ok/10 text-ok">
              <svg viewBox="0 0 16 16" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            </div>
            <h2 id={titleId} className="mt-5 text-xl font-semibold tracking-tight">
              Demo request received
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
              A solutions engineer will reach out to{" "}
              <span className="text-ink">{email}</span> within one business day with a few times
              that suit your timezone.
            </p>
            <p className="mt-4 font-mono text-xs text-faint">ref · {reference}</p>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="mt-7 inline-flex h-10 w-full items-center justify-center rounded-lg border border-line-strong text-sm font-medium transition-colors hover:bg-white/5"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-6">
            <h2 id={titleId} className="text-xl font-semibold tracking-tight">
              See RelayOps on your own traffic
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              30 minutes with an engineer. We will replay a real failure from your stack.
            </p>

            <div className="mt-6 grid gap-4">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted">Full name</span>
                <input name="name" required autoFocus autoComplete="name" placeholder="Maya Chen" className={fieldClass} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted">Work email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="maya@northwind.io" className={fieldClass} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-muted">Company</span>
                  <input name="company" required autoComplete="organization" placeholder="Northwind" className={fieldClass} />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-muted">Monthly events</span>
                  <select name="volume" defaultValue="100k-2m" className={`${fieldClass} appearance-none font-mono text-[13px]`}>
                    <option value="lt-100k">&lt; 100K</option>
                    <option value="100k-2m">100K – 2M</option>
                    <option value="2m-50m">2M – 50M</option>
                    <option value="gt-50m">50M +</option>
                  </select>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={state === "submitting"}
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors hover:bg-[#5558e8] disabled:cursor-wait disabled:opacity-80"
            >
              {state === "submitting" ? (
                <>
                  <span className="size-3.5 animate-spin rounded-full border-[1.5px] border-white border-r-transparent" />
                  Scheduling…
                </>
              ) : (
                "Request demo"
              )}
            </button>
            <p className="mt-3 text-center text-xs text-faint">No credit card. No sales sequence.</p>
          </form>
        )}
      </div>
    </div>
  );
}
