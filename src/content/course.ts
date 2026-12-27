import type { Lesson, Unit } from "./types";
import { unit1 } from "./unit-1";
import { unit2 } from "./unit-2";
import { unit3 } from "./unit-3";

export const units: Unit[] = [
  {
    title: "First meetings",
    summary: "Meet someone, say who you are and ask simple questions.",
    lessons: unit1,
  },
  {
    title: "Everyday life",
    summary: "Talk about your family and your day, and buy what you need.",
    lessons: unit2,
  },
  {
    title: "Getting things done",
    summary: "Find a home, book appointments, and talk about the past and the future.",
    lessons: unit3,
  },
];

export const lessons: Lesson[] = units.flatMap((u) => u.lessons);

export const getLesson = (id: string) => lessons.find((l) => l.id === id);
