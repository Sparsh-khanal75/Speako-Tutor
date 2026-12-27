import type { Attempt } from "./grade";
import { gradeLesson } from "./grade";
import type { Lesson } from "@/content/types";

/** For the first read of each lesson. */
export const READING_XP = 10;

export type Best = Record<string, { correct: number; total: number }>;

export type Progress = {
  xp: number;
  /** Best practice score by lesson. */
  best: Best;
  /** Lessons marked as read. */
  read: string[];
  /** Each day with a finished lesson, as YYYY-MM-DD. */
  days: string[];
};

export const NO_PROGRESS: Progress = { xp: 0, best: {}, read: [], days: [] };

/** For practice: 10 for finishing, plus 1 for each first-time right answer. get_progress() in SQL uses the same rule. */
export const attemptXp = (correct: number) => 10 + correct;

/** The learner's own calendar day, not the UTC one. */
export function localDay(d: Date): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

export function isDay(x: unknown): x is string {
  if (typeof x !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x)) return false;
  const d = new Date(`${x}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(x);
}

const dayBefore = (day: string) => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
};

/** Days in a row up to today. Yesterday still counts, so a streak isn't lost before the day is over. */
export function streak(days: string[], today: string): { length: number; doneToday: boolean } {
  const set = new Set(days);
  const doneToday = set.has(today);
  let day = doneToday ? today : dayBefore(today);
  let length = 0;
  while (set.has(day)) {
    length++;
    day = dayBefore(day);
  }
  return { length, doneToday };
}

/** Adds lessons that are still only in this browser to what the account has. */
export function withKept(
  saved: Progress,
  kept: Attempt[],
  getLesson: (id: string) => Lesson | undefined,
): Progress {
  let xp = saved.xp;
  const best = { ...saved.best };
  const read = new Set(saved.read);
  const days = new Set(saved.days);
  for (const a of kept) {
    const lesson = getLesson(a.lessonId);
    const rows = lesson && gradeLesson(lesson, a.answers);
    if (!rows) continue;
    if (a.day) days.add(a.day);
    if (rows.length === 0) {
      if (!read.has(a.lessonId)) xp += READING_XP;
      read.add(a.lessonId);
      continue;
    }
    const correct = rows.filter((r) => r.correct).length;
    xp += attemptXp(correct);
    if (correct >= (best[a.lessonId]?.correct ?? 0)) best[a.lessonId] = { correct, total: rows.length };
  }
  return { xp, best, read: [...read], days: [...days] };
}
