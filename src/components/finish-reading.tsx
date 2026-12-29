"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { KiteMark } from "./kites";
import { SaveStatus, useSaveAttempt } from "./save-attempt";
import { READING_XP } from "@/lib/progress";

type Props = { lessonId: string; questions: number; next?: { id: string; title: string } };

export function FinishReading({ lessonId, questions, next }: Props) {
  const [finished, setFinished] = useState(false);
  return (
    <section className="mt-16 rounded-3xl bg-(--unit) p-6 sm:p-8">
      {finished ? <Finished lessonId={lessonId} next={next} /> : (
        <>
          <h2>Read it all?</h2>
          <button type="button" className="btn mt-4" onClick={() => setFinished(true)}>Mark lesson as read</button>
        </>
      )}
      <p className="mt-6">If you like, check what you remember.</p>
      <Link href={`/lesson/${lessonId}/practice`} className="tile mt-3 inline-flex items-center font-semibold">Test yourself with {questions} questions</Link>
    </section>
  );
}

function Finished({ lessonId, next }: Omit<Props, "questions">) {
  const status = useSaveAttempt(lessonId, {});
  const heading = useRef<HTMLHeadingElement>(null);
  // The button that was pressed is gone, so focus moves here.
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  return (
    <>
      <KiteMark state="done" className="launch h-20 w-17" />
      <h2 ref={heading} tabIndex={-1} className="mt-4 outline-none">Lesson read</h2>
      <p className="mt-2">Your first read of a lesson earns {READING_XP} XP. Reading any lesson keeps your streak.</p>
      <SaveStatus status={status} />
      <div className="mt-4 flex flex-wrap gap-3">
        {next && <Link href={`/lesson/${next.id}`} className="btn">Read next: {next.title}</Link>}
        <Link href="/learn" className={next ? "tile font-semibold" : "btn"}>See all lessons</Link>
      </div>
    </>
  );
}
