"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lessons } from "@/content/course";
import type { Answer, Lesson } from "@/content/types";
import { grade, solution, type FirstAnswers, type Grade } from "@/lib/grade";
import { attemptXp } from "@/lib/progress";
import { ExerciseInput } from "./exercise-input";
import { KiteMark } from "./kites";
import { SaveStatus, useSaveAttempt } from "./save-attempt";

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [round, setRound] = useState(0);
  return <Run key={round} lesson={lesson} moved={round > 0} again={() => setRound(round + 1)} />;
}

function Run({ lesson, moved, again }: { lesson: Lesson; moved: boolean; again: () => void }) {
  const { exercises } = lesson;
  // Exercises still to get right. A wrong one goes to the back.
  const [queue, setQueue] = useState(() => exercises.map((_, i) => i));
  const [turn, setTurn] = useState(0);
  const [first, setFirst] = useState<FirstAnswers>({});
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [result, setResult] = useState<Grade | null>(null);

  const steps = exercises.length;
  const done = exercises.length - queue.length;
  const ex = exercises[queue[0]];
  const finished = !ex;
  const heading = useRef<HTMLHeadingElement>(null);

  // Move focus to the new step for keyboard and screen reader users.
  useEffect(() => {
    if ((moved || turn > 0) && document.activeElement?.id !== "gap") heading.current?.focus();
    window.scrollTo(0, 0);
  }, [turn, moved]);

  function check() {
    if (!ex || answer === null) return;
    setResult(grade(ex, answer));
    if (!Object.hasOwn(first, ex.id)) setFirst({ ...first, [ex.id]: answer });
  }

  function next() {
    setQueue(result?.correct ? queue.slice(1) : [...queue.slice(1), queue[0]]);
    setAnswer(null);
    setResult(null);
    setTurn(turn + 1);
  }

  /** For a question that can't be asked. It stays out of the score. */
  function skip() {
    setFirst(Object.fromEntries(Object.entries(first).filter(([id]) => id !== ex?.id)));
    setQueue(queue.slice(1));
    setAnswer(null);
    setTurn(turn + 1);
  }

  if (finished) return <Finished lesson={lesson} answers={first} again={again} />;

  return (
    <div className="flex flex-1 flex-col">
      <header className="overflow-x-clip bg-(--unit)">
        <div className="wrap flex max-w-3xl! items-center gap-8 py-2">
        <Link href={`/lesson/${lesson.id}`} className="flex min-h-12 items-center font-semibold underline underline-offset-4">Back to lesson</Link>
        <div role="progressbar" aria-label="Practice progress" aria-valuemin={0} aria-valuemax={steps} aria-valuenow={done}
          className="relative mr-5 h-0.5 flex-1 bg-ink/40">
          <div className="absolute inset-0 origin-left bg-ink transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${done / steps})` }} />
          <div className="absolute inset-0 transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `translateX(${(done / steps) * 100}%)` }}>
            <KiteMark className="absolute -top-5 -left-4 h-10 w-8 rotate-90" />
          </div>
        </div>
        <p aria-hidden className="font-semibold tabular-nums">{done} of {steps}</p>
        </div>
      </header>

        <form className="flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); if (result) next(); else check(); }}>
          <main id="main" className="wrap max-w-3xl! flex-1 py-10">
            {Object.hasOwn(first, ex.id) && !result && <p className="mb-2 font-semibold text-soft">Let’s try this one again</p>}
            <h1 ref={heading} tabIndex={-1} className="mb-8 text-3xl! outline-none sm:text-4xl!">{ex.prompt}</h1>
            <ExerciseInput key={turn} ex={ex} locked={result !== null} onChange={setAnswer} onSkip={skip} />
          </main>
          <Bar tone={result ? (result.correct ? "good" : "bad") : undefined}>
            <div role="status" className="min-w-0 flex-1">
              {result && (
                <div className="rise">
                  <p className="text-xl font-semibold">
                    {!result.correct ? "Not quite" : result.accentSlip ? "Right, but watch the accent" : "Right"}
                  </p>
                  {(!result.correct || result.accentSlip) && <p className="font-semibold">{solution(ex)}</p>}
                  <p>{ex.why}</p>
                </div>
              )}
            </div>
            <button className="btn w-full sm:w-auto" disabled={answer === null}>{result ? "Continue" : "Check"}</button>
          </Bar>
        </form>
    </div>
  );
}

function Bar({ tone, children }: { tone?: "good" | "bad"; children: React.ReactNode }) {
  const look = tone === "good" ? "bg-good-bg text-good" : tone === "bad" ? "bg-bad-bg text-bad" : "border-t border-hair bg-paper";
  return (
    <footer className={`sticky bottom-0 ${look}`}>
      <div className="wrap flex max-w-3xl! flex-wrap items-center gap-4 py-4 sm:flex-nowrap">{children}</div>
    </footer>
  );
}

function Finished({ lesson, answers, again }: { lesson: Lesson; answers: FirstAnswers; again: () => void }) {
  const status = useSaveAttempt(lesson.id, answers);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  // Skipped questions have no answer.
  const asked = lesson.exercises.filter((e) => Object.hasOwn(answers, e.id));
  const missed = asked.filter((e) => !grade(e, answers[e.id]).correct);
  const right = asked.length - missed.length;
  const following = lessons[lessons.findIndex((l) => l.id === lesson.id) + 1];

  return (
    <main id="main" className="wrap max-w-3xl! flex-1 py-12">
      <KiteMark state="done" className="launch h-24 w-20" />
      <h1 ref={heading} tabIndex={-1} className="mt-4 outline-none">{missed.length ? "Practice finished" : "All right first time"}</h1>
      <p className="mt-3 text-xl">You got {right} of {asked.length} right first time.</p>
      <p className="mt-4 inline-block rounded-xl bg-marigold px-4 py-1 text-2xl font-semibold text-[#14213d]">
        +{attemptXp(right)} XP
      </p>
      {missed.length > 0 && (
        <>
          <h2 className="mt-10">Worth another look</h2>
          <ul className="frame mt-4 divide-y divide-hair">
            {missed.map((e) => (
              <li key={e.id} className="px-5 py-3">
                <strong>{solution(e)}</strong>
                <p className="text-soft">{e.why}</p>
              </li>
            ))}
          </ul>
        </>
      )}
      <SaveStatus status={status} />
      <div className="mt-6 flex flex-wrap gap-3">
        {following && <Link href={`/lesson/${following.id}`} className="btn">Read next: {following.title}</Link>}
        <Link href="/learn" className={following ? "tile font-semibold" : "btn"}>See all lessons</Link>
        <button type="button" className="tile font-semibold" onClick={again}>Practise again</button>
      </div>
    </main>
  );
}
