import * as basics from "./a1/part-1";
import * as verbs from "./a1/part-2";
import * as talk from "./a1/part-3";
import type { Lesson, Unit } from "./types";
import { unit1 } from "./unit-1";
import { unit2 } from "./unit-2";
import { unit3 } from "./unit-3";

export const units: Unit[] = [
  {
    title: "Sounds and first words",
    summary: "Say the alphabet, greet people, count, and choose the right small word.",
    colour: "sun",
    lessons: [basics.alphabet, basics.greetings, basics.bigNumbers, basics.calendar, basics.articles],
  },
  {
    title: "Describe your world",
    summary: "Talk about people, things and places, and make the words match.",
    colour: "rose",
    lessons: [basics.beHave, basics.adjectives, basics.familyColours, verbs.pointing, verbs.going],
  },
  {
    title: "Say what you do",
    summary: "Learn the verb patterns for hobbies, work and your day.",
    colour: "leaf",
    lessons: [verbs.doing, verbs.erVerbs, verbs.adverbs, verbs.verbFamilies, verbs.routine],
  },
  {
    title: "Tell your story",
    summary: "Speak about the past and the future, other people and yourself.",
    colour: "plum",
    lessons: [talk.soon, talk.past, talk.joins, talk.people, talk.aboutMe],
  },
  {
    title: "First meetings",
    summary: "Meet someone, say who you are and ask simple questions.",
    colour: "sky",
    lessons: unit1,
  },
  {
    title: "Everyday life",
    summary: "Talk about your family and your day, and buy what you need.",
    colour: "sea",
    lessons: unit2,
  },
  {
    title: "Getting things done",
    summary: "Find a home, book appointments, and talk about the past and the future.",
    colour: "peach",
    lessons: unit3,
  },
];

export const lessons: Lesson[] = units.flatMap((u) => u.lessons);

export const getLesson = (id: string) => lessons.find((l) => l.id === id);
