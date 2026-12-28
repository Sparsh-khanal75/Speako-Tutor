import { recording } from "@/lib/recording";
import { plain } from "./marks";
import sounds from "./sounds.json";
import type { Block, Note, Story, Word } from "./types";

const all: Record<string, string> = sounds;
const add = <W extends { fr: string }>(w: W): W => ({ ...w, sound: all[recording(plain(w.fr)).slice(7, -4)] });

const inBlock = (b: Block): Block => {
  switch (b.type) {
    case "pattern": return { ...b, examples: b.examples.map(add) };
    case "letters": return { ...b, letters: b.letters.map(add) };
    case "cards": return { ...b, cards: b.cards.map(add) };
    case "verb": return { ...b, forms: b.forms.map(add) };
    case "pictures": return { ...b, items: b.items.map(add) };
    case "body": return { ...b, parts: b.parts.map(add) };
    case "words": return { ...b, words: b.words.map(add) };
    case "table": return { ...b, rows: b.rows.map(add) };
    case "mistakes": return { ...b, items: b.items.map(add) };
    default: return b;
  }
};

/** A note with “how to say it” under its French. Runs on the server, so the list is never sent to the browser. */
export const withSounds = (n: Note): Note => ({
  ...n,
  blocks: n.blocks?.map(inBlock),
  words: n.words?.map((w: Word) => add(w)),
});

export const storySounds = (s: Story): Story => ({ ...s, lines: s.lines.map(add) });
