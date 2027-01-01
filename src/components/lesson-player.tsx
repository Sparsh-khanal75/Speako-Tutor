"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lessons } from "@/content/course";
import type { Answer, Lesson } from "@/content/types";
import { grade, solution, type FirstAnswers, type Grade } from "@/lib/grade";
import { attemptXp } from "@/lib/progress";
import { ExerciseInput } from "./exercise-input";
import { Asked, Bar, KiteProgress, Landed } from "./practice-parts";
import { SaveStatus, useSaveAttempt } from "./save-attempt";

export function LessonPlayer({ lesson, unit }: { lesson: Lesson; unit?: string }) {
  const [round, setRound] = useState(0);
  return <Run key={round} lesson={lesson} unit={unit} moved={round > 0} again={() => setRound(round + 1)} />;
}

function Run({ lesson, unit, moved, again }: { lesson: Lesson; unit?: string; moved: boolean; again: () => void }) {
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

  if (finished) return <Finished lesson={lesson} unit={unit} answers={first} again={again} />;

  return (
    <div className="flex flex-1 flex-col">
      <header className="dusk overflow-x-clip bg-night">
        <div data-unit={unit} className="wrap flex max-w-4xl! items-center gap-8 py-2">
          <Link href={`/lesson/${lesson.id}`} className="flex min-h-12 items-center font-semibold underline underline-offset-4">Back to lesson</Link>
          <KiteProgress label="Practice progress" done={done} total={steps} />
        </div>
      </header>

      <form className="flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); if (result) next(); else check(); }}>
        <main id="main" className="flex-1">
          <Asked heading={heading} title={ex.prompt}>
            {Object.hasOwn(first, ex.id) && !result && <p className="text-lg font-semibold">Let’s try this one again</p>}
          </Asked>
          <div className="wrap max-w-4xl! py-8 sm:py-10">
            <ExerciseInput key={turn} ex={ex} locked={result !== null} onChange={setAnswer} onSkip={skip} />
          </div>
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

function Finished({ lesson, unit, answers, again }: { lesson: Lesson; unit?: string; answers: FirstAnswers; again: () => void }) {
  const status = useSaveAttempt(lesson.id, answers);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  // Skipped questions have no answer.
  const asked = lesson.exercises.filter((e) => Object.hasOwn(answers, e.id));
  const missed = asked.filter((e) => !grade(e, answers[e.id]).correct);
  const right = asked.length - missed.length;
  const following = lessons[lessons.findIndex((l) => l.id === lesson.id) + 1];

  return (
    <main id="main" className="flex-1">
      <Landed unit={unit} heading={heading} title={missed.length ? "Practice finished" : "All right first time"}>
        <p className="mt-4 text-xl">You got {right} of {asked.length} right first time.</p>
        <p className="mt-4 text-4xl font-semibold text-marigold [font-stretch:112%]">+{attemptXp(right)} XP</p>
        <SaveStatus status={status} />
        <div className="mt-6 flex flex-wrap gap-3">
          {following && <Link href={`/lesson/${following.id}`} className="btn">Read next: {following.title}</Link>}
          <Link href="/learn" className={following ? "tile inline-flex items-center font-semibold" : "btn"}>See all lessons</Link>
          <button type="button" className="tile font-semibold" onClick={again}>Practise again</button>
        </div>
      </Landed>
      {missed.length > 0 && (
        <div className="wrap py-14 md:py-20">
          <h2>Worth another look</h2>
          <p className="mt-4">These are in <Link href="/cards" className="font-semibold underline underline-offset-4">your cards</Link> now, so you’ll see them again.</p>
          <ul className="frame mt-6 divide-y divide-hair">
            {missed.map((e) => (
              <li key={e.id} className="px-5 py-3">
                <strong>{solution(e)}</strong>
                <p className="text-soft">{e.why}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}
