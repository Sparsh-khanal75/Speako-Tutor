import { describe, expect, it } from "vitest";
import { getLesson, lessons } from "@/content/course";
import type { Exercise } from "@/content/types";
import { grade } from "./grade";
import { isDay, localDay, NO_PROGRESS, streak, withKept } from "./progress";

describe("streak", () => {
  it("counts back from today across a month and a leap day", () => {
    expect(streak(["2028-03-01", "2028-02-29", "2028-02-28"], "2028-03-01")).toEqual({ length: 3, doneToday: true });
  });
  it("survives until the end of the next day", () => {
    expect(streak(["2026-12-26", "2026-12-25"], "2026-12-27")).toEqual({ length: 2, doneToday: false });
  });
  it("ends after a missed day", () => {
    expect(streak(["2026-12-25", "2026-12-24"], "2026-12-27").length).toBe(0);
  });
  it("stops at a gap and ignores repeats and order", () => {
    expect(streak(["2026-12-23", "2026-12-27", "2026-12-26", "2026-12-26"], "2026-12-27").length).toBe(2);
  });
});

describe("days", () => {
  it("uses the local calendar", () => {
    expect(localDay(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
  });
  it.each(["2026-02-31", "2026-1-5", "", null, "2026-13-01"])("rejects %j", (d) => expect(isDay(d)).toBe(false));
});

it("adds browser-only lessons to saved progress", () => {
  const lesson = lessons[0];
  const answers = Object.fromEntries(lesson.exercises.map((e) => [e.id, "wrong"]));
  const saved = { xp: 19, best: { [lesson.id]: { correct: 9, total: 9 } }, read: [], days: ["2026-12-26"] };
  const kept = [{ id: "x", lessonId: lesson.id, answers, day: "2026-12-27" }];
  expect(withKept(saved, kept, getLesson)).toEqual({ ...saved, xp: 29, days: ["2026-12-26", "2026-12-27"] });
  expect(withKept(NO_PROGRESS, [{ ...kept[0], lessonId: "gone" }], getLesson)).toEqual(NO_PROGRESS);
});

it("treats a missing accent as wrong when it changes the word", () => {
  const ou: Exercise = { id: "o", type: "gap", prompt: "", before: "", after: "", accept: ["où"], strictAccents: true, why: "" };
  expect(grade(ou, "ou").correct).toBe(false);
  expect(grade(ou, "Où")).toEqual({ correct: true });
});

it("gives reading XP once per lesson, and leaves practice scores alone", () => {
  const read = (id: string, lessonId: string, day: string) => ({ id, lessonId, answers: {}, day });
  const saved = { xp: 10, best: {}, read: ["say-hello"], days: ["2026-12-26"] };
  const kept = [read("a", "say-hello", "2026-12-27"), read("b", "numbers", "2026-12-27"), read("c", "numbers", "2026-12-28")];
  expect(withKept(saved, kept, getLesson)).toEqual({
    xp: 20, best: {}, read: ["say-hello", "numbers"], days: ["2026-12-26", "2026-12-27", "2026-12-28"],
  });
});
