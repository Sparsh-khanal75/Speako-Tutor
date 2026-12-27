type Base = {
  id: string;
  /** Shown after an answer: why the right answer is right. */
  why: string;
};

export type Exercise = Base &
  (
    | { type: "choice"; prompt: string; options: string[]; answer: string }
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
  body: string[];
  words?: { fr: string; en: string }[];
};

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  notes: Note[];
  exercises: Exercise[];
};

export type Unit = { title: string; summary: string; lessons: Lesson[] };
