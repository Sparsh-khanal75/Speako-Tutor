import { useSyncExternalStore } from "react";

/** Where the recording of a piece of French lives. Changing the text needs a new recording. */
export const recording = (text: string) =>
  `/audio/${text
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}.mp3`;

export const SLOW = 0.7;

/** One voice for the whole page: touching something new stops what was playing. */
type Voice = {
  playing: string | null;
  /** How long it lasts, known once it starts. */
  seconds: number | null;
  slow: boolean;
  failed: boolean;
};
let voice: Voice = { playing: null, seconds: null, slow: false, failed: false };
const silent = voice;
const listeners = new Set<() => void>();
let audio: HTMLAudioElement | undefined;
let queue: string[] = [];

function set(next: Partial<Voice>) {
  voice = { ...voice, ...next };
  listeners.forEach((f) => f());
}

function next() {
  const text = queue.shift();
  if (!audio || text === undefined) return set({ playing: null, seconds: null });
  audio.src = recording(text);
  audio.playbackRate = voice.slow ? SLOW : 1;
  set({ playing: text, seconds: null, failed: false });
  // Being cut off by the next touch also rejects, which is fine. Load errors arrive in onerror.
  audio.play().catch((e: unknown) => {
    if (e instanceof DOMException && e.name === "NotAllowedError") stop();
  });
}

export function speak(...texts: string[]) {
  if (!audio) {
    audio = new Audio();
    audio.onended = next;
    audio.onplaying = () => {
      if (audio && voice.playing) set({ seconds: audio.duration / audio.playbackRate });
    };
    audio.onerror = () => {
      queue = [];
      set({ playing: null, seconds: null, failed: true });
    };
  }
  queue = texts;
  next();
}

export function stop() {
  queue = [];
  audio?.pause();
  set({ playing: null, seconds: null });
}

export function setSlow(slow: boolean) {
  if (audio) audio.playbackRate = slow ? SLOW : 1;
  set({ slow });
}

export const useVoice = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    () => voice,
    () => silent,
  );

/** Props for anything that speaks: touching it says the text, and it shows while it does. */
export function useSay(text: string) {
  const { playing, seconds } = useVoice();
  const on = playing === text;
  return {
    "data-playing": on || undefined,
    "data-saying": (on && seconds !== null) || undefined,
    style: on && seconds !== null ? ({ "--say": `${seconds}s` } as React.CSSProperties) : undefined,
    onClick: () => speak(text),
  };
}
