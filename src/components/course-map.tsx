"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { saveAttempt } from "@/app/actions";
import { getLesson } from "@/content/course";
import type { Unit } from "@/content/types";
import { gradeLesson } from "@/lib/grade";
import { dropAttempt, useKeptAttempts } from "@/lib/guest";
import type { Best } from "@/lib/user";

/** signedIn is null while the session is still loading. */
export function CourseMap({ units, best, signedIn }: {
  units: Unit[]; best: Best; signedIn: boolean | null;
}) {
  const router = useRouter();
  const kept = useKeptAttempts();

  // Lessons done as a guest move into the account at the first chance.
  useEffect(() => {
    if (!signedIn || kept.length === 0) return;
    let stop = false;
    (async () => {
      let saved = false;
      for (const attempt of kept) {
        const result = await saveAttempt(attempt).catch(() => "failed" as const);
        if (stop) return;
        if (result === "saved") saved = true;
        if (result === "saved" || result === "invalid") dropAttempt(attempt.id);
      }
      if (saved) router.refresh();
    })();
    return () => {
      stop = true;
    };
  }, [signedIn, kept, router]);

  const results: Best = { ...best };
  for (const a of kept) {
    const lesson = getLesson(a.lessonId);
    const rows = lesson && gradeLesson(lesson, a.answers);
    if (!rows) continue;
    const correct = rows.filter((r) => r.correct).length;
    if (correct >= (results[a.lessonId]?.correct ?? 0)) {
      results[a.lessonId] = { correct, total: rows.length };
    }
  }

  return (
    <>
      {signedIn === false && kept.length > 0 && (
        <p className="mb-8 rounded-[10px] bg-panel px-5 py-4">
          Your progress is only in this browser.{" "}
          <Link href="/signup" className="font-semibold underline">Create an account</Link> to keep it.
        </p>
      )}
      {units.map((unit, i) => (
        <section key={unit.title}>
          <h1 className="text-4xl">Unit {i + 1}: {unit.title}</h1>
          <p className="mt-2 text-soft">{unit.summary}</p>
          <ol className="mt-8">
            {unit.lessons.map((l, n) => {
              const done = l.id ? results[l.id] : undefined;
              return (
                <li key={l.title} className="relative flex gap-5 pb-8 last:pb-0">
                  {n < unit.lessons.length - 1 && (
                    <span aria-hidden className="absolute top-12 bottom-0 left-6 border-l-2 border-dashed border-line" />
                  )}
                  <svg aria-hidden viewBox="0 0 48 56" className="h-14 w-12 shrink-0">
                    <path d="M24 2 46 25 24 54 2 25Z" fill={l.id ? "var(--kite)" : "var(--paper)"} stroke="var(--line)" strokeWidth={l.id ? 0 : 2} />
                    {l.id && <path d="M24 2 46 25H2Z" fill="var(--marigold)" />}
                    {done && <path d="m15 30 7 7 12-13" fill="none" stroke="#fff" strokeWidth="5" />}
                  </svg>
                  <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-3">
                    <div className="min-w-0">
                      <h2 className="text-2xl">{l.title}</h2>
                      <p className="text-soft">{l.summary}</p>
                      {done && <p className="font-semibold">Best: {done.correct} of {done.total} right first time</p>}
                    </div>
                    {l.id ? (
                      <Link href={`/lesson/${l.id}`} className="btn">{done ? "Practise again" : "Start"}</Link>
                    ) : (
                      <span className="text-soft">Coming soon</span>
                    )}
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
