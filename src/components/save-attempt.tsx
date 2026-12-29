"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { saveAttempt } from "@/app/actions";
import type { FirstAnswers } from "@/lib/grade";
import { keptAttempts } from "@/lib/guest";
import { localDay } from "@/lib/progress";

export type Status = "saving" | "saved" | "guest" | "failed";

/** Saves once, when the component appears. No answers means the lesson was read. */
export function useSaveAttempt(lessonId: string, answers: FirstAnswers): Status {
  const [status, setStatus] = useState<Status>("saving");
  const [attempt] = useState(() => ({ id: crypto.randomUUID(), lessonId, answers, day: localDay(new Date()) }));

  useEffect(() => {
    // Keep a copy first, so a lost connection never loses the lesson.
    keptAttempts.keep(attempt);
    saveAttempt(attempt)
      .catch(() => "failed" as const)
      .then((r) => {
        if (r === "saved") keptAttempts.drop([attempt]);
        setStatus(r === "invalid" ? "failed" : r);
      });
  }, [attempt]);

  return status;
}

export function SaveStatus({ status }: { status: Status }) {
  return (
    <p role="status" className="mt-4 min-h-7">
      {status === "saving" && "Saving…"}
      {status === "saved" && "Saved to your account."}
      {status === "failed" && "Couldn’t save to your account. It’s kept in this browser and we’ll try again from the lessons page."}
      {status === "guest" && (
        <>
          Kept in this browser. <Link href="/signup" className="font-semibold underline">Create an account</Link> to keep it for good.
        </>
      )}
    </p>
  );
}
