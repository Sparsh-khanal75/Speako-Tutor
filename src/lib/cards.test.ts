import { describe, expect, it } from "vitest";
import { lessons } from "@/content/course";
import { speaks, spoken } from "@/content/spoken";
import { deck, getCard, isReview, NEW_A_DAY, planDay, schedule, withKeptCards, wordsIn, NO_CARDS, type Review } from "./cards";
import { solution } from "./grade";
import { recording } from "./recording";

const TODAY = "2026-12-29";
const seen = (card: string, ...days: [day: string, knew: boolean][]): Review[] => days.map(([day, knew]) => ({ card, day, knew }));
const plusDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

describe("schedule", () => {
  it("waits longer each time a card is known", () => {
    const reviews: Review[] = [];
    let day = TODAY;
    let last = 0;
    for (let i = 0; i < 5; i++) {
      reviews.push({ card: "a", day, knew: true });
      const plan = schedule(reviews)!;
      expect(plan.gap).toBeGreaterThan(last);
      expect(plan.due).toBe(plusDays(day, plan.gap));
      last = plan.gap;
      day = plan.due;
    }
  });
  it("brings a forgotten card back within a couple of days, even a well known one", () => {
    expect(schedule(seen("a", [TODAY, false]))?.due).toBe("2026-12-30");
    const known = seen("a", ["2026-10-01", true], ["2026-10-04", true], ["2026-10-18", true]);
    expect(schedule(known)!.gap).toBeGreaterThan(30);
    expect(schedule([...known, ...seen("a", [TODAY, false])])!.gap).toBeLessThan(7);
  });
  it("doesn't depend on the order reviews arrive in", () => {
    const r = seen("a", ["2026-12-01", true], ["2026-12-04", false], ["2026-12-06", true]);
    expect(schedule(r.toReversed())).toEqual(schedule(r));
  });
  it("is empty for a new card", () => expect(schedule([])).toBeNull());
});

describe("deck", () => {
  const [a, b] = lessons;
  it("starts with mistakes, then takes words from each lesson in turn", () => {
    const cards = deck([a.id, b.id], [`${b.id}/${b.exercises[0].id}`]);
    expect(cards[0]).toMatchObject({ type: "missed", ex: b.exercises[0] });
    expect(cards.slice(1, 5).map((c) => c.lesson.id)).toEqual([a.id, b.id, a.id, b.id]);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });
  it("is empty before the first lesson, and skips what no longer exists", () => {
    expect(deck([], [])).toEqual([]);
    expect(deck(["gone"], ["gone/x", "x"])).toEqual([]);
  });
  it("has words in every lesson, and says all of them aloud", () => {
    const files = new Set(lessons.flatMap(spoken).map(recording));
    for (const l of lessons) expect(wordsIn(l.id), l.id).toBeGreaterThan(5);
    for (const c of deck(lessons.map((l) => l.id), lessons.flatMap((l) => l.exercises.map((e) => `${l.id}/${e.id}`)))) {
      if (c.type === "word") expect(files.has(recording(c.fr)), c.fr).toBe(true);
      else if (speaks(c.ex)) expect(files.has(recording(solution(c.ex))), c.id).toBe(true);
      expect(getCard(c.id)).toBe(c);
      expect(c.id.length).toBeLessThanOrEqual(200);
    }
  });
});

describe("planDay", () => {
  const cards = deck([lessons[1].id], []);
  it("limits new cards, and counts the ones already seen today", () => {
    expect(planDay(cards, [], TODAY).fresh).toHaveLength(NEW_A_DAY);
    const four = cards.slice(0, 4).flatMap((c) => seen(c.id, [TODAY, true]));
    const plan = planDay(cards, four, TODAY);
    expect(plan.fresh.map((c) => c.id)).toEqual(cards.slice(4, NEW_A_DAY).map((c) => c.id));
    expect(plan).toMatchObject({ due: [], started: 4, known: 0, next: { count: 4 } });
    expect(plan.fresh.length + plan.later.length).toBe(cards.length - 4);
  });
  it("puts the longest overdue first and doesn't count them as new", () => {
    const reviews = [...seen(cards[0].id, ["2026-12-20", true]), ...seen(cards[1].id, ["2026-12-01", true])];
    const plan = planDay(cards, reviews, TODAY);
    expect(plan.due.map((c) => c.id)).toEqual([cards[1].id, cards[0].id]);
    expect(plan.fresh).toHaveLength(NEW_A_DAY);
  });
  it("asks for a forgotten card tomorrow, not again today", () => {
    const r = seen(cards[0].id, [TODAY, false]);
    expect(planDay(cards, r, TODAY).due).toEqual([]);
    expect(planDay(cards, r, "2026-12-30").due.map((c) => c.id)).toEqual([cards[0].id]);
  });
});

describe("withKeptCards", () => {
  it("finds mistakes in lessons kept in the browser", () => {
    const l = lessons[0];
    const answers = Object.fromEntries(l.exercises.map((e) => [e.id, "wrong"]));
    expect(withKeptCards(NO_CARDS, [{ id: "x", lessonId: l.id, answers }], []).missed).toEqual(l.exercises.map((e) => `${l.id}/${e.id}`));
    expect(withKeptCards(NO_CARDS, [{ id: "x", lessonId: l.id, answers: {} }], []).missed).toEqual([]);
  });
  it("keeps the first answer of a day", () => {
    const saved = { missed: [], reviews: seen("a", [TODAY, false]) };
    expect(withKeptCards(saved, [], seen("a", [TODAY, true])).reviews).toEqual(saved.reviews);
  });
});

it.each([null, {}, { card: "", day: TODAY, knew: true }, { card: "a", day: "2026-02-31", knew: true }, { card: "a", day: TODAY, knew: 1 }, { card: "a".repeat(201), day: TODAY, knew: true }])(
  "refuses %j as a review", (x) => expect(isReview(x)).toBe(false));
