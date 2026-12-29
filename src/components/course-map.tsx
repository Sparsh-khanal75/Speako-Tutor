"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import { Chevron, KiteMark } from "./kites";
import { getLesson, lessons, units } from "@/content/course";
import { deck, planDay, withKeptCards, type CardLog } from "@/lib/cards";
import { streak, withKept, type Progress } from "@/lib/progress";
import { useToday } from "@/lib/today";
import { Stat } from "./stat";
import { useSync } from "./use-sync";

/** signedIn is null while the session is still loading. */
export function CourseMap({ saved, log, signedIn }: { saved: Progress; log: CardLog; signedIn: boolean | null }) {
  const { attempts, reviews } = useSync(signedIn);
  const today = useToday();

  const { xp, best, read, days } = withKept(saved, attempts, getLesson);
  const isDone = (id: string) => read.includes(id) || Boolean(best[id]);
  const run = signedIn !== null && today ? streak([...days, ...reviews.map((r) => r.day)], today) : null;
  const show = (n: number) => (signedIn === null ? "–" : n);

  const cards = withKeptCards(log, attempts, reviews);
  const plan = signedIn !== null && today ? planDay(deck([...read, ...Object.keys(best)], cards.missed), cards.reviews, today) : null;
  const waiting = plan ? plan.due.length + plan.fresh.length : 0;
  const upNext = signedIn === null ? undefined : lessons.find((l) => !isDone(l.id));

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-end">
        <div>
          <h1>Your lessons</h1>
          <p className="mt-3 min-h-7 text-lg text-soft">
            {run && (run.doneToday
              ? "You’ve studied today. Come back tomorrow to keep your streak."
              : run.length > 0
                ? "Read a lesson or go through your cards today to keep your streak."
                : "Read a lesson today to start a streak.")}
          </p>
          {/* Holds its place until the session is known, so the list below doesn't jump. */}
          {(signedIn === null || upNext || waiting > 0) && (
            <div className="mt-5 flex min-h-12 flex-wrap gap-3">
              {upNext && <Link href={`/lesson/${upNext.id}`} className="btn">{upNext === lessons[0] ? "Start" : "Read next"}: {upNext.title}</Link>}
              {waiting > 0 && <Link href="/cards" className={upNext ? "tile inline-flex items-center font-semibold" : "btn"}>Go through {waiting} {waiting === 1 ? "card" : "cards"}</Link>}
            </div>
          )}
        </div>
        <dl className="frame grid grid-cols-3 divide-x divide-hair">
          <Stat label="day streak" value={run ? run.length : "–"} />
          <Stat label="XP" value={show(xp)} />
          <Stat label={`of ${lessons.length} done`} value={show(lessons.filter((l) => isDone(l.id)).length)} />
        </dl>
      </div>
      {signedIn === false && attempts.length + reviews.length > 0 && (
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
