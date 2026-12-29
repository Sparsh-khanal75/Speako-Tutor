"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore, ViewTransition } from "react";
import { saveAttempt } from "@/app/actions";
import { Chevron, KiteMark } from "./kites";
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

  const { xp, best, read, days } = withKept(saved, kept, getLesson);
  const isDone = (id: string) => read.includes(id) || Boolean(best[id]);
  const run = signedIn !== null && today ? streak(days, today) : null;
  const show = (n: number) => (signedIn === null ? "–" : n);

  const upNext = signedIn === null ? undefined : lessons.find((l) => !isDone(l.id));

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-end">
        <div>
          <h1>Your lessons</h1>
          <p className="mt-3 min-h-7 text-lg text-soft">
            {run && (run.doneToday
              ? "You’ve done a lesson today. Come back tomorrow to keep your streak."
              : run.length > 0
                ? "Read a lesson today to keep your streak."
                : "Read a lesson today to start a streak.")}
          </p>
          {/* Holds its place until the session is known, so the list below doesn't jump. */}
          {(signedIn === null || upNext) && (
            <div className="mt-5 min-h-12">
              {upNext && <Link href={`/lesson/${upNext.id}`} className="btn">{upNext === lessons[0] ? "Start" : "Read next"}: {upNext.title}</Link>}
            </div>
          )}
        </div>
        <dl className="frame grid grid-cols-3 divide-x divide-hair">
          <Stat label="day streak" value={run ? run.length : "–"} />
          <Stat label="XP" value={show(xp)} />
          <Stat label={`of ${lessons.length} done`} value={show(lessons.filter((l) => isDone(l.id)).length)} />
        </dl>
      </div>
      {signedIn === false && kept.length > 0 && (
        <p className="frame mt-6 px-5 py-4">
          Your progress is only in this browser.{" "}
          <Link href="/signup" className="font-semibold underline underline-offset-4">Create an account</Link> to keep it.
        </p>
      )}
      {units.map((unit, i) => {
        const read = unit.lessons.filter((l) => isDone(l.id)).length;
        return (
          <section key={unit.title} data-unit={unit.colour} className="mt-12 grid items-start gap-4 lg:grid-cols-[20rem_1fr] lg:gap-8">
            <div className="rounded-2xl bg-(--unit) p-6 lg:sticky lg:top-8">
              <p className="text-5xl leading-none font-semibold text-(--deep) [font-stretch:118%]" aria-hidden>{i + 1}</p>
              <h2 className="mt-3"><span className="sr-only">Unit {i + 1}: </span>{unit.title}</h2>
              <p className="mt-2">{unit.summary}</p>
              <p className="mt-4 font-semibold">{show(read)} of {unit.lessons.length} done</p>
            </div>
            <ol className="frame divide-y divide-hair">
              {unit.lessons.map((l) => {
                const done = isDone(l.id);
                const score = best[l.id];
                const isNext = l === upNext;
                return (
                  <li key={l.id}>
                    <Link href={`/lesson/${l.id}`} className="row items-center">
                      <ViewTransition name={`kite-${l.id}`} share="fly" default="none">
                        <span className="shrink-0"><KiteMark state={done ? "done" : isNext ? "open" : "later"} className="h-12 w-10" /></span>
                      </ViewTransition>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl leading-snug font-semibold">{l.title}</span>
                        <span className="block leading-snug text-soft">{l.summary}</span>
                        {score && <span className="mt-1 block font-semibold">Practice: {score.correct} of {score.total} right first time</span>}
                      </span>
                      {isNext && <span className="font-semibold">Next</span>}
                      <Chevron />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex flex-col-reverse justify-end px-4 py-4 sm:px-5">
      <dt className="leading-tight text-soft">{label}</dt>
      <dd className="text-3xl leading-tight font-semibold tabular-nums [font-stretch:112%]">{value}</dd>
    </div>
  );
}
