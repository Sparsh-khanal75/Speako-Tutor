import type { Answer, Exercise, Lesson } from "@/content/types";
import { isDay } from "./progress";

export type Grade = { correct: boolean; accentSlip?: boolean };

const tidy = (s: string) =>
  s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/œ/g, "oe")
    .replace(/[.,!?;:«»"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const stripAccents = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "");

const sameList = (a: Answer, b: string[]) =>
  Array.isArray(a) && a.length === b.length && a.every((x, i) => x === b[i]);

export function grade(ex: Exercise, answer: Answer): Grade {
  switch (ex.type) {
    case "choice":
      return { correct: answer === ex.answer };
    case "listen":
      return { correct: answer === ex.audio };
    case "order":
      return { correct: sameList(answer, ex.answer) };
    case "match":
      return { correct: sameList(answer, ex.pairs.map(([, en]) => en)) };
    case "gap": {
      if (typeof answer !== "string") return { correct: false };
      const given = tidy(answer);
      if (ex.accept.some((a) => tidy(a) === given)) return { correct: true };
      if (ex.strictAccents) return { correct: false };
      // A missing accent is a spelling slip, not a wrong word.
      const close = ex.accept.some((a) => stripAccents(tidy(a)) === stripAccents(given));
      return close ? { correct: true, accentSlip: true } : { correct: false };
    }
  }
}

export function solution(ex: Exercise): string {
  switch (ex.type) {
    case "choice":
      return ex.answer;
    case "listen":
      return ex.audio;
    case "order":
      return ex.answer.join(" ").replace(/ -|- /g, "-");
    case "match":
      return ex.pairs.map(([fr, en]) => `${fr} = ${en}`).join("; ");
    case "gap":
      return ex.before || !ex.after
        ? ex.before + ex.accept[0] + ex.after
        : ex.accept[0][0].toUpperCase() + ex.accept[0].slice(1) + ex.after;
  }
}

/** Exercise id to the learner's first answer. */
export type FirstAnswers = Record<string, Answer>;

export type Attempt = {
  id: string;
  lessonId: string;
  answers: FirstAnswers;
  /** The learner's local date, YYYY-MM-DD. Missing on lessons kept before streaks existed. */
  day?: string;
};

const UUID = /^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const isText = (x: unknown) => typeof x === "string" && x.length <= 200;

/** Checks data that came from a browser before it is graded or stored. */
export function isAttempt(x: unknown): x is Attempt {
  if (typeof x !== "object" || x === null) return false;
  const { id, lessonId, answers, day } = x as Record<string, unknown>;
  return (
    typeof id === "string" &&
    UUID.test(id) &&
    isText(lessonId) &&
    (day === undefined || isDay(day)) &&
    typeof answers === "object" &&
    answers !== null &&
    Object.values(answers).every(
      (a) => isText(a) || (Array.isArray(a) && a.length <= 20 && a.every(isText)),
    )
  );
}

/** Marks a whole lesson, or returns null if an answer is missing. No answers at all means the lesson was only read. Listening can be skipped when its recording won't load. */
export function gradeLesson(lesson: Lesson, answers: FirstAnswers) {
  const rows: { exercise_id: string; answer: Answer; correct: boolean }[] = [];
  if (Object.keys(answers).length === 0) return rows;
  for (const ex of lesson.exercises) {
    if (!Object.hasOwn(answers, ex.id)) {
      if (ex.type === "listen") continue;
      return null;
    }
    rows.push({
      exercise_id: ex.id,
      answer: answers[ex.id],
      correct: grade(ex, answers[ex.id]).correct,
    });
  }
  return rows;
}
