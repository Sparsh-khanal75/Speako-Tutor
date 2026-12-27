import type { Block, Picture, Tone, Word } from "../types";

// Short forms that keep the lessons easy to read and check.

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
