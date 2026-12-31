import { solution } from "@/lib/grade";
import { inShort } from "./in-short";
import { plain, splitFrench } from "./marks";
import { stories } from "./stories";
import type { Block, Exercise, Lesson } from "./types";

const starred = (text: string) => splitFrench(text).filter((_, i) => i % 2 === 1);

const inBlock = (b: Block): string[] => {
  switch (b.type) {
    case "letters": return b.letters.map((w) => w.fr);
    case "pattern": return b.examples.map((w) => w.fr);
    case "cards": return b.cards.map((w) => w.fr);
    case "verb": return b.forms.map((w) => w.fr);
    case "line": return b.points.map((w) => w.fr);
    case "pictures": return b.items.map((w) => w.fr);
    case "body": return b.parts.map((w) => w.fr);
    case "words": return b.words.map((w) => w.fr);
    case "table": return b.rows.map((r) => r.fr);
    case "terms": return b.terms.flatMap((t) => starred(t.meaning));
    case "mistakes": return b.items.flatMap((i) => [i.fr, ...starred(i.why)]);
    case "check": return b.items.flatMap((i) => starred(i.answer));
    case "steps": return b.steps.flatMap(starred);
    case "text":
    case "tip": return starred(b.text);
  }
};

/** Whether an exercise has one French answer to say. */
export const speaks = (e: Exercise) => e.type !== "match" && !(e.type === "choice" && e.silent);

/** Every piece of French in a lesson that has a recording. */
export const spoken = (lesson: Lesson): string[] => [
  ...lesson.notes.flatMap((n) => [
    ...n.body.flatMap(starred),
    ...(n.blocks ?? []).flatMap(inBlock).map(plain),
    ...(n.words ?? []).map((w) => w.fr),
  ]),
  ...stories[lesson.id].lines.map((l) => l.fr),
  ...[...inShort[lesson.id].points, ...inShort[lesson.id].answers.map(([, a]) => a)].flatMap(starred),
  ...lesson.exercises.filter(speaks).map(solution),
];
