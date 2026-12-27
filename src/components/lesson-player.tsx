"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { saveAttempt } from "@/app/actions";
import { lessons } from "@/content/course";
import type { Answer, Lesson, Note } from "@/content/types";
import { grade, solution, type FirstAnswers, type Grade } from "@/lib/grade";
import { dropAttempt, keepAttempt } from "@/lib/guest";
import { attemptXp, localDay } from "@/lib/progress";
import { say, useFrenchVoice } from "@/lib/speech";
import { ExerciseInput } from "./exercise-input";

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [round, setRound] = useState(0);
  return <Run key={round} lesson={lesson} again={() => setRound(round + 1)} />;
}

function Run({ lesson, again }: { lesson: Lesson; again: () => void }) {
  const { notes, exercises } = lesson;
  const [note, setNote] = useState(0);
  // Exercises still to get right. A wrong one goes to the back.
  const [queue, setQueue] = useState(() => exercises.map((_, i) => i));
  const [turn, setTurn] = useState(0);
  const [first, setFirst] = useState<FirstAnswers>({});
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [result, setResult] = useState<Grade | null>(null);

  const steps = notes.length + exercises.length;
  const done = note + exercises.length - queue.length;
  const ex = exercises[queue[0]];
  const finished = !ex;
  const heading = useRef<HTMLHeadingElement>(null);

  // Move focus to the new step for keyboard and screen reader users.
  useEffect(() => {
    if (note + turn > 0 && document.activeElement?.id !== "gap") heading.current?.focus();
    window.scrollTo(0, 0);
  }, [note, turn]);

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

  const reading = note < notes.length;
  return (
    <div className="flex flex-1 flex-col">
      <header className="wrap flex max-w-2xl! items-center gap-4 pt-4">
        <Link href="/learn" className="py-3 font-semibold">Leave</Link>
        <div role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={steps} aria-valuenow={done}
          className="h-3 flex-1 overflow-hidden rounded-full bg-panel">
          <div className="h-full bg-marigold transition-[width] motion-reduce:transition-none" style={{ width: `${(done / steps) * 100}%` }} />
        </div>
      </header>

      {reading ? (
        <>
          <main className="wrap max-w-2xl! flex-1 py-8">
            <NoteView note={notes[note]} heading={heading} />
          </main>
          <Bar>
            <button className="btn w-full sm:ml-auto sm:w-auto" onClick={() => setNote(note + 1)}>
              {note === notes.length - 1 ? "Start practice" : "Continue"}
            </button>
          </Bar>
        </>
      ) : (
        <form className="flex flex-1 flex-col" onSubmit={(e) => { e.preventDefault(); if (result) next(); else check(); }}>
          <main className="wrap max-w-2xl! flex-1 py-8">
            {Object.hasOwn(first, ex.id) && !result && <p className="mb-2 font-semibold text-soft">Let’s try this one again</p>}
            <h1 ref={heading} tabIndex={-1} className="mb-6 text-3xl outline-none">{ex.prompt}</h1>
            <ExerciseInput key={turn} ex={ex} locked={result !== null} onChange={setAnswer} onSkip={skip} />
          </main>
          <Bar tone={result ? (result.correct ? "good" : "bad") : undefined}>
            <div role="status" className="min-w-0 flex-1">
              {result && (
                <>
                  <p className="font-display text-xl font-bold">
                    {!result.correct ? "Not quite" : result.accentSlip ? "Right, but watch the accent" : "Right"}
                  </p>
                  {(!result.correct || result.accentSlip) && <p className="font-semibold">{solution(ex)}</p>}
                  <p>{ex.why}</p>
                </>
              )}
            </div>
            <button className="btn w-full sm:w-auto" disabled={answer === null}>{result ? "Continue" : "Check"}</button>
          </Bar>
        </form>
      )}
    </div>
  );
}

function Bar({ tone, children }: { tone?: "good" | "bad"; children: React.ReactNode }) {
  const look = tone === "good" ? "bg-good-bg text-good" : tone === "bad" ? "bg-bad-bg text-bad" : "bg-paper";
  return (
    <footer className={`sticky bottom-0 ${look}`}>
      <div className="wrap flex max-w-2xl! flex-wrap items-center gap-4 py-4 sm:flex-nowrap">{children}</div>
    </footer>
  );
}

function NoteView({ note, heading }: { note: Note; heading: React.Ref<HTMLHeadingElement> }) {
  const hasVoice = useFrenchVoice();
  return (
    <>
      <h1 ref={heading} tabIndex={-1} className="text-4xl outline-none">{note.title}</h1>
      {note.body.map((p) => <p key={p} className="mt-4 text-lg">{p}</p>)}
      {note.words && (
        <ul className="mt-6 divide-y-2 divide-paper overflow-hidden rounded-[10px] bg-panel">
          {note.words.map((w) => (
            <li key={w.fr} className="flex items-center gap-4 px-5 py-2">
              <div className="grid min-w-0 flex-1 gap-x-4 sm:grid-cols-2">
                <strong lang="fr" className="text-lg">{w.fr}</strong>
                <span>{w.en}</span>
              </div>
              {hasVoice && (
                <button type="button" onClick={() => say(w.fr)} aria-label={`Hear ${w.fr}`} className="min-h-11 px-2 font-semibold underline">
                  Hear it
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Finished({ lesson, answers, again }: { lesson: Lesson; answers: FirstAnswers; again: () => void }) {
  const [status, setStatus] = useState<"saving" | "saved" | "guest" | "failed">("saving");
  const [attempt] = useState(() => ({ id: crypto.randomUUID(), lessonId: lesson.id, answers, day: localDay(new Date()) }));

  useEffect(() => {
    // Keep a copy first, so a lost connection never loses the lesson.
    keepAttempt(attempt);
    saveAttempt(attempt)
      .catch(() => "failed" as const)
      .then((r) => {
        if (r === "saved") dropAttempt(attempt.id);
        setStatus(r === "invalid" ? "failed" : r);
      });
  }, [attempt]);

  // Skipped questions have no answer.
  const asked = lesson.exercises.filter((e) => Object.hasOwn(answers, e.id));
  const missed = asked.filter((e) => !grade(e, answers[e.id]).correct);
  const right = asked.length - missed.length;
  const following = lessons[lessons.findIndex((l) => l.id === lesson.id) + 1];

  return (
    <main className="wrap max-w-2xl! flex-1 py-12">
      <h1 className="text-4xl">{missed.length ? "Lesson finished" : "Perfect lesson"}</h1>
      <p className="mt-3 text-xl">You got {right} of {asked.length} right first time.</p>
      <p className="mt-4 inline-block rounded-[10px] bg-marigold px-4 py-1 font-display text-2xl font-bold text-[#14213d]">
        +{attemptXp(right)} XP
      </p>
      {missed.length > 0 && (
        <>
          <h2 className="mt-8 text-2xl">Worth another look</h2>
          <ul className="mt-3 divide-y-2 divide-paper overflow-hidden rounded-[10px] bg-panel">
            {missed.map((e) => (
              <li key={e.id} className="px-5 py-3">
                <strong>{solution(e)}</strong>
                <p className="text-soft">{e.why}</p>
              </li>
            ))}
          </ul>
        </>
      )}
      <p role="status" className="mt-8 min-h-7">
        {status === "saving" && "Saving…"}
        {status === "saved" && "Saved to your account."}
        {status === "failed" && "Couldn’t save to your account. It’s kept in this browser and we’ll try again from the lessons page."}
        {status === "guest" && (
          <>
            Kept in this browser. <Link href="/signup" className="font-semibold underline">Create an account</Link> to keep it for good.
          </>
        )}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {following && <Link href={`/lesson/${following.id}`} className="btn">Next: {following.title}</Link>}
        <Link href="/learn" className={following ? "tile font-semibold" : "btn"}>All lessons</Link>
        <button type="button" className="tile font-semibold" onClick={again}>Practise again</button>
      </div>
    </main>
  );
}
