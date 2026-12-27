"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { saveAttempt } from "@/app/actions";
import { getLesson, lessons, units } from "@/content/course";
import { dropAttempt, useKeptAttempts } from "@/lib/guest";
import { localDay, streak, withKept, type Progress } from "@/lib/progress";

const never = () => () => {};
/** Null on the server, which doesn't know the learner's time zone. */
const useToday = () => useSyncExternalStore(never, () => localDay(new Date()), () => null);

/** signedIn is null while the session is still loading. */
export function CourseMap({ saved, signedIn }: { saved: Progress; signedIn: boolean | null }) {
  const router = useRouter();
  const kept = useKeptAttempts();
  const today = useToday();

  // Lessons done as a guest move into the account at the first chance.
  useEffect(() => {
    if (!signedIn || kept.length === 0) return;
    let stop = false;
    (async () => {
      let moved = false;
      for (const attempt of kept) {
        const result = await saveAttempt(attempt).catch(() => "failed" as const);
        if (stop) return;
        if (result === "saved") moved = true;
        if (result === "saved" || result === "invalid") dropAttempt(attempt.id);
      }
      if (moved) router.refresh();
    })();
    return () => {
      stop = true;
    };
  }, [signedIn, kept, router]);

  const { xp, best, days } = withKept(saved, kept, getLesson);
  const nextUp = lessons.find((l) => !best[l.id])?.id;
  const run = signedIn !== null && today ? streak(days, today) : null;
  const show = (n: number) => (signedIn === null ? "–" : n);

  return (
    <>
      <h1 className="text-4xl">Your lessons</h1>
      <dl className="mt-6 grid grid-cols-3 gap-4 rounded-[10px] bg-panel px-5 py-4">
        <Stat label="day streak" value={run ? run.length : "–"} />
        <Stat label="XP" value={show(xp)} />
        <Stat label={`of ${lessons.length} lessons`} value={show(lessons.filter((l) => best[l.id]).length)} />
      </dl>
      <p className="mt-3 min-h-7 text-soft">
        {run && (run.doneToday
          ? "You’ve practised today. Come back tomorrow to keep your streak."
          : run.length > 0
            ? "Finish a lesson today to keep your streak."
            : "Finish a lesson today to start a streak.")}
      </p>
      {signedIn === false && kept.length > 0 && (
        <p className="mt-4 rounded-[10px] border-2 border-line px-5 py-4">
          Your progress is only in this browser.{" "}
          <Link href="/signup" className="font-semibold underline">Create an account</Link> to keep it.
        </p>
      )}
      {units.map((unit, i) => (
        <section key={unit.title} className="mt-12">
          <h2 className="text-3xl">Unit {i + 1}: {unit.title}</h2>
          <p className="mt-2 text-soft">{unit.summary}</p>
          <ol className="mt-8">
            {unit.lessons.map((l, n) => {
              const done = best[l.id];
              const isNext = signedIn !== null && l.id === nextUp;
              return (
                <li key={l.id} className="relative flex gap-5 pb-8 last:pb-0">
                  {n < unit.lessons.length - 1 && (
                    <span aria-hidden className="absolute top-12 bottom-0 left-6 border-l-2 border-dashed border-line" />
                  )}
                  <svg aria-hidden viewBox="0 0 48 56" className="relative h-14 w-12 shrink-0">
                    <path d="M24 2 46 25 24 54 2 25Z" fill={done || isNext ? "var(--kite)" : "var(--paper)"} stroke="var(--line)" strokeWidth={done || isNext ? 0 : 2} />
                    {(done || isNext) && <path d="M24 2 46 25H2Z" fill="var(--marigold)" />}
                    {done && <path d="m15 30 7 7 12-13" fill="none" stroke="#fff" strokeWidth="5" />}
                  </svg>
                  <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-3">
                    <div className="min-w-0">
                      <h3 className="text-2xl">{l.title}</h3>
                      <p className="text-soft">{l.summary}</p>
                      {done && <p className="font-semibold">Best: {done.correct} of {done.total} right first time</p>}
                    </div>
                    <Link href={`/lesson/${l.id}`} aria-label={`${done ? "Practise again" : "Start"}: ${l.title}`}
                      className={isNext ? "btn" : "tile font-semibold"}>
                      {done ? "Practise again" : "Start"}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="leading-tight text-soft">{label}</dt>
      <dd className="font-display text-3xl font-bold tabular-nums">{value}</dd>
    </div>
  );
}
