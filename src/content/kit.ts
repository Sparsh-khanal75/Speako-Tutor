import type { Block, Note, Picture, Tone, Word } from "./types";

// Short forms that keep the lessons easy to read and check.

/** One part of a lesson: its opening words, then its blocks. */
export const note = (title: string, body: string | string[], ...blocks: Block[]): Note => ({ title, body: [body].flat().filter(Boolean), blocks });

export const words = (...w: [fr: string, en: string][]): Word[] => w.map(([fr, en]) => ({ fr, en }));

export const pattern = (parts: [text: string, label?: string, tone?: Tone][], ...examples: [string, string][]): Block => ({
  type: "pattern",
  parts: parts.map(([text, label, tone]) => ({ text, label, tone })),
  examples: words(...examples),
});

export const letters = (...l: [letter: string, fr: string, en: string][]): Block => ({
  type: "letters",
  letters: l.map(([letter, fr, en]) => ({ letter, fr, en })),
});

type Card = [label: string, fr: string, en: string, tone?: Tone];
const toCard = ([label, fr, en, tone]: Card) => ({ label, fr, en, tone });
export const cards = (...c: Card[]): Block => ({ type: "cards", cards: c.map(toCard) });
export const choose = (question: string, ...c: Card[]): Block => ({ type: "cards", question, cards: c.map(toCard) });

/** Forms in the order je, tu, il/elle, nous, vous, ils/elles. */
export const verb = (en: string, ...forms: [string, string, string, string, string, string]): Block => ({
  type: "verb",
  en,
  forms: forms.map((fr, i) => ({ fr, en: ["I", "you (तिमी)", "he, she", "we", "you (तपाईं)", "they"][i] })),
});

export const line = (...points: [fr: string, en: string, tone?: Tone][]): Block => ({
  type: "line",
  points: points.map(([fr, en, tone]) => ({ fr, en, tone })),
});

export const pictures = (...items: [Picture, string, string][]): Block => ({
  type: "pictures",
  items: items.map(([picture, fr, en]) => ({ picture, fr, en })),
});

export const tip = (text: string): Block => ({ type: "tip", text });

export const text = (text: string): Block => ({ type: "text", text });
export const list = (...w: [fr: string, en: string][]): Block => ({ type: "words", words: words(...w) });
export const steps = (...steps: string[]): Block => ({ type: "steps", steps });

export const terms = (...t: [term: string, nepali: string, meaning: string][]): Block => ({
  type: "terms",
  terms: t.map(([term, nepali, meaning]) => ({ term, nepali: nepali || undefined, meaning })),
});

export const mistakes = (...m: [wrong: string, right: string, why: string][]): Block => ({
  type: "mistakes",
  items: m.map(([wrong, fr, why]) => ({ wrong, fr, why })),
});

export const check = (...c: [question: string, answer: string][]): Block => ({
  type: "check",
  items: c.map(([question, answer]) => ({ question, answer })),
});

/** Said one after the other, with a pause between them. */
const together = (forms: string[]) =>
  [...new Set(forms)].reduce((all, f) => all + (/[.?!]$/.test(all) ? " " : ", ") + f);

/** Rows are "form | form | form", then the English. A heading can start with its tone, as in "f:she",
 * or with # when its column holds a label, not French. */
export const table = (heads: string, ...rows: [forms: string, en: string][]): Block => {
  const tops = heads.split(" | ").map((h) => {
    const [, mark, text] = /^(#|[mfpvnabc]:)(.*)/.exec(h) ?? ["", "", h];
    return mark === "#" ? { text, label: true } : { text, tone: (mark[0] || undefined) as Tone | undefined };
  });
  return {
    type: "table",
    heads: tops,
    rows: rows.map(([forms, en]) => {
      const cells = forms.split(" | ");
      return { cells, fr: together(cells.filter((c, i) => c !== "–" && !tops[i].label)), en };
    }),
  };
};

const fourForms = "m:one, masc. | f:one, fem. | p:many, masc. | p:many, fem.";

/** Describing words, from "petit | petite" to all four forms. A third part gives a masculine plural that isn’t + s. */
export const adjectives = (...rows: [forms: string, en: string][]): Block => {
  const full = rows.map(([forms, en]) => {
    const [m, f = m, mp = /[sx]$/.test(m) ? m : `${m}s`, fp = `${f}s`] = forms.split(" | ");
    return { cells: [m, f, mp, fp], fr: m === f ? m : `${m}, ${f}`, en };
  });
  const block = table(fourForms);
  return block.type === "table" ? { ...block, rows: full } : block;
};
