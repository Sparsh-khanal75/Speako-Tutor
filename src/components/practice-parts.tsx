import { KiteMark } from "./kites";
import { Night } from "./night";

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

/** The question, across the whole page in the colour of its unit. The answer goes below it. */
export function Asked({ title, heading, tall = false, children }: {
  title: string; heading: React.RefObject<HTMLHeadingElement | null>; tall?: boolean; children?: React.ReactNode;
}) {
  return (
    <div className="bg-(--unit)">
      <div className={`wrap flex max-w-4xl! flex-col justify-end gap-4 py-8 sm:py-12 ${tall ? "min-h-64 sm:min-h-88" : ""}`}>
        <h1 ref={heading} tabIndex={-1} className="text-4xl! outline-none sm:text-6xl!">{title}</h1>
        {children}
      </div>
    </div>
  );
}

/** The end of a round: a kite goes up and the next steps are right there. */
export function Landed({ title, unit, heading, children }: { title: string; unit?: string; heading: React.RefObject<HTMLHeadingElement | null>; children: React.ReactNode }) {
  return (
    <Night unit={unit} className="grid items-end gap-x-8 gap-y-6 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h1 ref={heading} tabIndex={-1} className="outline-none">{title}</h1>
        {children}
      </div>
      <KiteMark state="done" className="launch h-24 w-21 max-sm:row-start-1 sm:h-56 sm:w-48" />
    </Night>
  );
}

/** The answer buttons, always in reach at the bottom. */
export function Bar({ tone, children }: { tone?: "good" | "bad"; children: React.ReactNode }) {
  const look = tone === "good" ? "bg-good-bg text-good" : tone === "bad" ? "bg-bad-bg text-bad" : "border-t border-hair bg-paper";
  return (
    <footer className={`sticky bottom-0 ${look}`}>
      <div className="wrap flex max-w-4xl! flex-wrap items-center gap-4 py-4 sm:flex-nowrap">{children}</div>
    </footer>
  );
}
