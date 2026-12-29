import { createEmptyCard, fsrs, Rating } from "ts-fsrs";
import { lessons } from "@/content/course";
import { plain } from "@/content/marks";
import type { Exercise, Lesson } from "@/content/types";
import { gradeLesson, type Attempt } from "./grade";
import { isDay } from "./progress";
import { recording } from "./recording";

/** New cards a day, and the most cards in one sitting. */
export const NEW_A_DAY = 10;
export const SITTING = 20;

/** The first answer to a card on a day. Later answers that day are only practice. */
export type Review = { card: string; day: string; knew: boolean };

/** What the account knows: exercises got wrong at the first try, as lesson/exercise, and every review. */
export type CardLog = { missed: string[]; reviews: Review[] };
export const NO_CARDS: CardLog = { missed: [], reviews: [] };

export type Card = { id: string; lesson: Lesson } & (
  | { type: "word"; fr: string; en: string }
  | { type: "missed"; ex: Exercise }
);

/** Checks data that came from a browser before it is stored. */
export function isReview(x: unknown): x is Review {
  if (typeof x !== "object" || x === null) return false;
  const { card, day, knew } = x as Record<string, unknown>;
  return typeof card === "string" && card.length > 0 && card.length <= 200 && isDay(day) && typeof knew === "boolean";
}

/** The same words can be taught twice. They share one recording, so they share one card. */
export const wordId = (fr: string) => recording(plain(fr)).slice(7, -4);

/** Every card there can be. Word ids have no slash and exercise ids do, so they never clash. */
const cards = new Map<string, Card>();
/** The word cards each lesson brings, in the order they are taught. */
const taught = new Map<string, string[]>();
for (const lesson of lessons) {
  const ids = new Set<string>();
  for (const note of lesson.notes) {
    for (const w of [...(note.blocks ?? []).flatMap((b) => (b.type === "words" ? b.words : [])), ...(note.words ?? [])]) {
      const id = wordId(w.fr);
      ids.add(id);
      if (!cards.has(id)) cards.set(id, { id, lesson, type: "word", fr: plain(w.fr), en: w.en });
    }
  }
  taught.set(lesson.id, [...ids]);
  for (const ex of lesson.exercises) cards.set(`${lesson.id}/${ex.id}`, { id: `${lesson.id}/${ex.id}`, lesson, type: "missed", ex });
}

export const getCard = (id: string) => cards.get(id);
export const wordsIn = (lessonId: string) => taught.get(lessonId)?.length ?? 0;

/** The learner's cards in the order to learn them: mistakes first, then a mix of words from every lesson read. */
export function deck(read: string[], missed: string[]): Card[] {
  const lists = lessons.filter((l) => read.includes(l.id)).map((l) => taught.get(l.id) ?? []);
  const ids = new Set(missed);
  for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (i < l.length) ids.add(l[i]);
  return [...ids].flatMap((id) => getCard(id) ?? []);
}

/** Adds what is still only in this browser to what the account has. */
export function withKeptCards(saved: CardLog, attempts: Attempt[], reviews: Review[]): CardLog {
  const missed = new Set(saved.missed);
  for (const a of attempts) {
    const lesson = lessons.find((l) => l.id === a.lessonId);
    for (const row of (lesson && gradeLesson(lesson, a.answers)) ?? []) if (!row.correct) missed.add(`${a.lessonId}/${row.exercise_id}`);
  }
  // The first answer of the day is the one that counts, as in the database.
  const days = new Map<string, Review>();
  for (const r of [...saved.reviews, ...reviews]) {
    const key = `${r.card} ${r.day}`;
    if (!days.has(key)) days.set(key, r);
  }
  return { missed: [...missed], reviews: [...days.values()] };
}

// FSRS works in whole days here: a forgotten card comes back tomorrow at the earliest.
const scheduler = fsrs({ enable_short_term: false, enable_fuzz: false, maximum_interval: 365 });
const at = (day: string) => new Date(`${day}T00:00:00Z`);

export type Plan = { due: string; /** Days until then, counted from the last review. */ gap: number };

/** When a card should come back, from all its reviews. Null while it is new. */
export function schedule(reviews: Review[]): Plan | null {
  if (reviews.length === 0) return null;
  const sorted = reviews.toSorted((a, b) => a.day.localeCompare(b.day));
  let card = createEmptyCard(at(sorted[0].day));
  for (const r of sorted) card = scheduler.next(card, at(r.day), r.knew ? Rating.Good : Rating.Again).card;
  return { due: card.due.toISOString().slice(0, 10), gap: card.scheduled_days };
}

export type Today = {
  /** Cards to see again, the longest overdue first. */
  due: Card[];
  /** New cards for today, up to the daily number. */
  fresh: Card[];
  /** New cards beyond that. */
  later: Card[];
  started: number;
  /** Cards that now stay in memory for three weeks or more. */
  known: number;
  /** The next day with cards to see again, and how many. */
  next: { day: string; count: number } | null;
};

export function planDay(cardsOwned: Card[], reviews: Review[], today: string): Today {
  const byCard = new Map<string, Review[]>();
  for (const r of reviews) byCard.set(r.card, [...(byCard.get(r.card) ?? []), r]);

  const due: { card: Card; day: string }[] = [];
  const unseen: Card[] = [];
  const ahead = new Map<string, number>();
  let known = 0;
  let newToday = 0;
  for (const card of cardsOwned) {
    const plan = schedule(byCard.get(card.id) ?? []);
    if (!plan) {
      unseen.push(card);
      continue;
    }
    if (plan.gap >= 21) known++;
    if (byCard.get(card.id)?.every((r) => r.day >= today)) newToday++;
    if (plan.due <= today) due.push({ card, day: plan.due });
    else ahead.set(plan.due, (ahead.get(plan.due) ?? 0) + 1);
  }
  const room = Math.max(0, NEW_A_DAY - newToday);
  const day = [...ahead.keys()].sort()[0];
  return {
    due: due.sort((a, b) => a.day.localeCompare(b.day)).map((d) => d.card),
    fresh: unseen.slice(0, room),
    later: unseen.slice(room),
    started: cardsOwned.length - unseen.length,
    known,
    next: day ? { day, count: ahead.get(day) ?? 0 } : null,
  };
}
