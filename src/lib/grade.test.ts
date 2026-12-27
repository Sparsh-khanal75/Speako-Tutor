import { describe, expect, it } from "vitest";
import { lessons, units } from "@/content/course";
import type { Answer, Exercise } from "@/content/types";
import { existsSync, readdirSync } from "node:fs";
import { recording } from "./speech";
import { grade, gradeLesson, isAttempt } from "./grade";

const right = (ex: Exercise): Answer => {
  switch (ex.type) {
    case "choice": return ex.answer;
    case "listen": return ex.audio;
    case "gap": return ex.accept[0];
    case "order": return ex.answer;
    case "match": return ex.pairs.map(([, en]) => en);
  }
};

const gap: Exercise = {
  id: "g", type: "gap", prompt: "", before: "", after: "", accept: ["s’il vous plaît"], why: "",
};

describe("gap answers", () => {
  it("ignores case, spacing, punctuation and apostrophe style", () => {
    expect(grade(gap, "  S'il  vous plaît. ")).toEqual({ correct: true });
  });
  it("accepts a missing accent but flags it", () => {
    expect(grade(gap, "s'il vous plait")).toEqual({ correct: true, accentSlip: true });
  });
  it("accepts accents typed as separate characters", () => {
    expect(grade(gap, "s'il vous plaît".normalize("NFD"))).toEqual({ correct: true });
  });
  it("rejects other words and empty answers", () => {
    expect(grade(gap, "s'il te plaît").correct).toBe(false);
    expect(grade(gap, "").correct).toBe(false);
  });
});

describe("attempts from the browser", () => {
  const id = "3f0e8a52-7c1d-4b7e-9a51-0d6a3c1b2e4f";
  it("accepts a well-formed attempt", () => {
    expect(isAttempt({ id, lessonId: "x", answers: { a: "b", c: ["d"] } })).toBe(true);
  });
  it.each([
    null,
    {},
    { id: "1", lessonId: "x", answers: {} },
    { id, lessonId: "x", answers: { a: 5 } },
    { id, lessonId: "x", answers: {}, day: "2026-02-31" },
    { id, lessonId: "x", answers: { a: "z".repeat(201) } },
  ])("rejects %j", (x) => expect(isAttempt(x)).toBe(false));
});

describe.each(lessons)("lesson $id", (lesson) => {
  const all = Object.fromEntries(lesson.exercises.map((e) => [e.id, right(e)]));

  it("has unique exercise ids", () => {
    expect(new Set(lesson.exercises.map((e) => e.id)).size).toBe(lesson.exercises.length);
  });
  it.each(lesson.exercises)("$id can be solved, and can be got wrong", (ex) => {
    expect(grade(ex, right(ex)).correct).toBe(true);
    expect(grade(ex, ex.type === "order" || ex.type === "match" ? ["no"] : "no").correct).toBe(false);
    if (ex.type === "choice") expect(ex.options).toContain(ex.answer);
    if (ex.type === "listen") {
      expect(ex.options).toContain(ex.audio);
      expect(existsSync(`public${recording(ex.audio)}`), `record public${recording(ex.audio)}`).toBe(true);
    }
    if ("options" in ex) expect(new Set(ex.options).size).toBe(ex.options.length);
    if (ex.type === "order") {
      expect(ex.tiles.slice(0, ex.answer.length)).not.toEqual(ex.answer);
      const left = [...ex.tiles];
      for (const t of ex.answer) {
        expect(left).toContain(t);
        left.splice(left.indexOf(t), 1);
      }
    }
    if (ex.type === "match") {
      expect(new Set(ex.pairs.map(([, en]) => en)).size).toBe(ex.pairs.length);
    }
  });
  it("marks a full set and refuses a partial one", () => {
    expect(gradeLesson(lesson, all)?.every((r) => r.correct)).toBe(true);
    expect(gradeLesson(lesson, {})).toBeNull();
  });
  it("leaves out a skipped listening question, but no other", () => {
    for (const ex of lesson.exercises) {
      const rest = Object.fromEntries(Object.entries(all).filter(([id]) => id !== ex.id));
      if (ex.type === "listen") expect(gradeLesson(lesson, rest)).toHaveLength(lesson.exercises.length - 1);
      else expect(gradeLesson(lesson, rest)).toBeNull();
    }
  });
});

it("has three units of five lessons with unique ids", () => {
  const ids = lessons.map((l) => l.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(units.map((u) => u.lessons.length)).toEqual([5, 5, 5]);
});

it("has one recording per listening sentence and no leftovers", () => {
  const sentences = new Set(lessons.flatMap((l) => l.exercises.flatMap((e) => (e.type === "listen" ? e.audio : []))));
  expect(readdirSync("public/audio").map((f) => `/audio/${f}`).sort()).toEqual([...sentences].map(recording).sort());
});
