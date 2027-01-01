"use client";

import { useEffect, useRef, useState } from "react";
import { SlowSwitch, SoundSwitch } from "./french";

type Part = { id: string; title: string };

/** The part of the lesson on screen. */
function useHere(parts: Part[]) {
  const [here, setHere] = useState(0);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(parts.findIndex((p) => p.id === e.target.id))),
      { rootMargin: "-20% 0px -75%" },
    );
    parts.forEach(({ id }) => {
      const part = document.getElementById(id);
      if (part) seen.observe(part);
    });
    return () => seen.disconnect();
  }, [parts]);

  return here;
}

/** The parts of a lesson, with the one on screen marked and kept in view. */
function PartList({ parts, here, onPick, className = "" }: { parts: Part[]; here: number; onPick?: () => void; className?: string }) {
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = box.current;
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && link) nav.scrollTop = link.offsetTop - (nav.clientHeight - link.offsetHeight) / 2;
  }, [here]);

  return (
    <nav ref={box} aria-label="In this lesson" className={`relative min-h-0 overflow-y-auto overscroll-contain ${className}`}>
      <ol className="ml-px border-l border-hair">
        {parts.map((p, i) => (
          <li key={p.id}>
            <a href={`#${p.id}`} aria-current={here === i ? "true" : undefined} onClick={onPick}
              className="relative -ml-px flex min-h-11 items-center py-2 pl-4 leading-snug text-soft -outline-offset-3! hover:text-ink aria-current:font-semibold aria-current:text-ink aria-current:before:absolute aria-current:before:inset-y-1 aria-current:before:left-0 aria-current:before:w-1 aria-current:before:rounded-full aria-current:before:bg-(--deep)">
              {p.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Beside the lesson on a wide screen. */
export function Contents({ parts }: { parts: Part[] }) {
  return <PartList parts={parts} here={useHere(parts)} />;
}

/** Stays at the top of a phone screen: where you are, a way to jump, and the slow voice. */
export function LessonBar({ parts }: { parts: Part[] }) {
  const here = useHere(parts);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={bar} className="sticky top-0 z-10 -mx-4 border-b border-hair bg-canvas px-4 py-1 sm:-mx-6 sm:px-6 lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <button ref={button} type="button" aria-expanded={open} aria-controls="parts" onClick={() => setOpen(!open)}
          className="-ml-2 flex min-h-12 items-center gap-2 rounded-(--round) px-2 font-semibold tabular-nums hover:bg-panel">
          Part {here + 1} of {parts.length}
          <svg aria-hidden viewBox="0 0 24 24" className={`size-5 shrink-0 text-soft ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </button>
        <SlowSwitch />
      </div>
      <div id="parts" hidden={!open}
        className="absolute inset-x-0 top-full flex max-h-[min(70dvh,32rem)] flex-col border-y border-hair bg-paper px-4 pt-1 pb-3 shadow-[0_12px_24px_rgb(20_33_61/.07)] [[hidden]]:hidden sm:px-6">
        {open && <>
          <SoundSwitch />
          <PartList parts={parts} here={here} onPick={() => setOpen(false)} className="mt-1" />
        </>}
      </div>
    </div>
  );
}
