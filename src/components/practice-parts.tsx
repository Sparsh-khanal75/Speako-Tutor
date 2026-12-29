import { KiteMark } from "./kites";

/** A kite moves along its string as cards or questions are finished. */
export function KiteProgress({ label, done, total }: { label: string; done: number; total: number }) {
  return (
    <>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
        className="relative mr-5 h-0.5 flex-1 bg-ink/40">
        <div className="absolute inset-0 origin-left bg-ink transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${done / total})` }} />
        <div className="absolute inset-0 transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `translateX(${(done / total) * 100}%)` }}>
          <KiteMark className="absolute -top-5 -left-4 h-10 w-8 rotate-90" />
        </div>
      </div>
      <p aria-hidden className="font-semibold tabular-nums">{done} of {total}</p>
    </>
  );
}

/** The answer buttons, always in reach at the bottom. */
export function Bar({ tone, children }: { tone?: "good" | "bad"; children: React.ReactNode }) {
  const look = tone === "good" ? "bg-good-bg text-good" : tone === "bad" ? "bg-bad-bg text-bad" : "border-t border-hair bg-paper";
  return (
    <footer className={`sticky bottom-0 ${look}`}>
      <div className="wrap flex max-w-3xl! flex-wrap items-center gap-4 py-4 sm:flex-nowrap">{children}</div>
    </footer>
  );
}
