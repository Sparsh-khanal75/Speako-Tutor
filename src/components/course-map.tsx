"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import { Chevron, Flight, KiteMark } from "./kites";
import { Night } from "./night";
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

  const state = (l: (typeof lessons)[number]) => (isDone(l.id) ? "done" : l === upNext ? "open" : "later");

  return (
    <>
      <Night className="grid gap-x-10 gap-y-10 pb-0! lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-end">
        <div className="lg:pb-14">
          <h1>Your lessons</h1>
          <p className="mt-4 min-h-14 max-w-md text-xl leading-snug text-pretty">
            {run && (run.doneToday
              ? "You’ve studied today. Come back tomorrow to keep your streak."
              : run.length > 0
                ? "Read a lesson or go through your cards today to keep your streak."
                : "Read a lesson today to start a streak.")}
          </p>
          {/* Holds its place until the session is known, so the list below doesn't jump. */}
          {(signedIn === null || upNext || waiting > 0) && (
            <div className="mt-6 flex min-h-12 flex-wrap gap-3">
              {upNext && <Link href={`/lesson/${upNext.id}`} className="btn">{upNext === lessons[0] ? "Start" : "Read next"}: {upNext.title}</Link>}
              {waiting > 0 && <Link href="/cards" className={upNext ? "tile inline-flex items-center font-semibold" : "btn"}>Go through {waiting} {waiting === 1 ? "card" : "cards"}</Link>}
            </div>
          )}
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
            <Stat label="day streak" value={run ? run.length : "–"} />
            <Stat label="XP" value={show(xp)} />
            <Stat label={`of ${lessons.length} done`} value={show(lessons.filter((l) => isDone(l.id)).length)} />
          </dl>
          {signedIn === false && attempts.length + reviews.length > 0 && (
            <p className="mt-8">
              Your progress is only in this browser.{" "}
              <Link href="/signup" className="font-semibold underline underline-offset-4">Create an account</Link> to keep it.
            </p>
          )}
        </div>
        <Flight units={units.map((u) => ({ colour: u.colour, lessons: u.lessons.map(state) }))} />
      </Night>
      {units.map((unit, i) => (
        <section key={unit.title} data-unit={unit.colour} className="bg-(--unit)">
          <div className="wrap grid items-start gap-x-16 gap-y-8 py-14 lg:grid-cols-[20rem_minmax(0,1fr)] lg:py-20">
            <div className="lg:sticky lg:top-10">
              <h2>{i + 1}. {unit.title}</h2>
              <p className="mt-4 text-lg leading-snug text-pretty">{unit.summary}</p>
              <p className="mt-4 font-semibold">{show(unit.lessons.filter((l) => isDone(l.id)).length)} of {unit.lessons.length} done</p>
            </div>
            <ol className="divide-y divide-ink/25 border-y border-ink/25">
              {unit.lessons.map((l) => {
                const score = best[l.id];
                const isNext = l === upNext;
                return (
                  <li key={l.id}>
                    <Link href={`/lesson/${l.id}`} className={`row items-center hover:bg-ink/5! max-sm:px-3! sm:py-4! ${isNext ? "bg-paper" : ""}`}>
                      <ViewTransition name={`kite-${l.id}`} share="fly" default="none">
                        <span className="shrink-0"><KiteMark state={state(l)} className="h-14 w-12" /></span>
                      </ViewTransition>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl leading-snug font-semibold sm:text-2xl sm:leading-snug">{l.title}</span>
                        <span className="block leading-snug text-pretty">{l.summary}</span>
                        {score && <span className="mt-1 block font-semibold">Practice: {score.correct} of {score.total} right first time</span>}
                      </span>
                      {isNext && <span className="font-semibold">Next</span>}
                      <Chevron />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ))}
    </>
  );
}
