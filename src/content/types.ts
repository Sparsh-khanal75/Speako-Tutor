type Base = {
  id: string;
  /** Shown after an answer: why the right answer is right. */
  why: string;
};

export type Exercise = Base &
  (
    | {
        type: "choice";
        prompt: string;
        options: string[];
        answer: string;
        /** Set when the answer isn't French, so there is nothing to hear. */
        silent?: true;
      }
    | {
        type: "gap";
        prompt: string;
        /** Text either side of the blank. */
        before: string;
        after: string;
        /** The first entry is the one shown as the correct answer. */
        accept: string[];
        /** Set when a missing accent makes a different word, as in ou and où. */
        strictAccents?: true;
      }
    | { type: "listen"; prompt: string; audio: string; options: string[] }
    | {
        type: "order";
        prompt: string;
        /** Tiles in the order they are shown, including any spare ones. */
        tiles: string[];
        answer: string[];
      }
    | { type: "match"; prompt: string; pairs: [french: string, english: string][] }
  );

/** choice, gap, listen: the text. order: tiles in order. match: the English for each pair. */
export type Answer = string | string[];

export type Note = {
  title: string;
  /** French between *stars* can be touched to hear it. */
  body: string[];
  blocks?: Block[];
  words?: Word[];
};

/** French can hold [brackets] around the part to colour, such as an ending. */
export type Word = {
  fr: string;
  en: string;
  /** How to say it, spelled for an English reader. Added from sounds.json when the page is made. */
  sound?: string;
};

/**
 * One colour code for the whole course: masculine, feminine, plural, verb, not.
 * a, b and c only tell groups apart and carry no meaning of their own.
 */
export type Tone = "m" | "f" | "p" | "v" | "n" | "a" | "b" | "c";

export type Picture =
  | { colour: string }
  | { draw: "sun" | "rain" | "snow" | "wind" | "hot" | "cold" | "happy" | "sad" | "angry" | "tired" | "ill" }
  | { place: "in" | "on" | "under" | "front" | "behind" | "next" | "between" | "far" }
  | { clock: [hour: number, minute: number] };

export type Block =
  /** The alphabet, with the vowels in their own colour. */
  | { type: "letters"; letters: (Word & { letter: string })[] }
  /** Tiles that join to make a sentence, then examples to hear. A tile starting with = or → shows that sign instead of +. */
  | { type: "pattern"; parts: { text: string; label?: string; tone?: Tone }[]; examples: Word[] }
  /** Coloured cards. With a question, they are drawn as the branches of a choice. */
  | { type: "cards"; question?: string; cards: (Word & { label: string; tone?: Tone })[] }
  /** A verb in the present, with its endings coloured. */
  | { type: "verb"; en: string; forms: Word[] }
  /** Points along a line, such as days or a scale. */
  | { type: "line"; points: (Word & { tone?: Tone })[] }
  | { type: "pictures"; items: (Word & { picture: Picture })[] }
  /** A drawing of a person with numbered parts. */
  | { type: "body"; parts: (Word & { at: [x: number, y: number] })[] }
  | { type: "words"; words: Word[] }
  /** Forms side by side. Touching a row says all of them, except the labels. */
  | { type: "table"; heads: { text: string; tone?: Tone; label?: boolean }[]; rows: (Word & { cells: string[] })[] }
  /** A word about language, its Nepali name, and what it means. */
  | { type: "terms"; terms: { term: string; nepali?: string; meaning: string }[] }
  /** The wrong way crossed out, then the right one to hear. */
  | { type: "mistakes"; items: { wrong: string; fr: string; why: string; sound?: string }[] }
  /** Questions with the answer hidden until it is asked for. */
  | { type: "check"; items: { question: string; answer: string }[] }
  /** French between *stars* can be touched in these too, and in meanings, whys and answers. */
  | { type: "steps"; steps: string[] }
  | { type: "text"; text: string }
  | { type: "tip"; text: string };

export type Story = {
  title: string;
  lines: { who: string; fr: string; en: string; sound?: string }[];
};

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  notes: Note[];
  exercises: Exercise[];
};

export type Unit = {
  title: string;
  summary: string;
  /** Background of the unit, from globals.css. */
  colour: "sky" | "sun" | "leaf" | "rose" | "plum" | "sea" | "peach";
  lessons: Lesson[];
};
