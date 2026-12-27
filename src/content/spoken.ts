import { stories } from "./stories";
import type { Block, Lesson } from "./types";

/** Splits "Say *bonjour* first" into text and French. Odd entries are French. */
export const splitFrench = (text: string) => text.split("*");

/** The words to say, without the marks used for colour and joined sounds. */
export const plain = (fr: string) => fr.replace(/[[\]]/g, "").replace(/‿/g, " ").replace(/ \| /g, " ");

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
    case "tip": return starred(b.text);
  }
};

/** Every piece of French in a lesson that has a recording. */
export const spoken = (lesson: Lesson): string[] => [
  ...lesson.notes.flatMap((n) => [
    ...n.body.flatMap(starred),
    ...(n.blocks ?? []).flatMap(inBlock).map(plain),
    ...(n.words ?? []).map((w) => w.fr),
  ]),
  ...stories[lesson.id].lines.map((l) => l.fr),
  ...lesson.exercises.flatMap((e) => (e.type === "listen" ? e.audio : [])),
];
