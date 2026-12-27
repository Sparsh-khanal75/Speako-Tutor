import type { Lesson, Unit } from "./types";
import { sayHello } from "./say-hello";

export const lessons: Lesson[] = [sayHello];

export const getLesson = (id: string) => lessons.find((l) => l.id === id);

export const units: Unit[] = [
  {
    title: "First meetings",
    summary: "Meet someone, say who you are and ask simple questions.",
    lessons: [
      { id: sayHello.id, title: sayHello.title, summary: sayHello.summary },
      { title: "Introduce yourself", summary: "Your name, and the verb être." },
      { title: "Numbers", summary: "Count, and give your phone number." },
      { title: "Where you’re from", summary: "Countries, nationalities and languages." },
      { title: "Ask a question", summary: "Three ways to ask, from casual to formal." },
    ],
  },
];
