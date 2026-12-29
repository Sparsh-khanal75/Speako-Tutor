import { useSyncExternalStore } from "react";
import { recording } from "./recording";

export const SLOW = 0.7;

/** One voice for the whole page: touching something new stops what was playing. */
type Voice = {
  playing: string | null;
  /** How long it lasts, known once it starts. */
  seconds: number | null;
  slow: boolean;
  /** Whether “how to say it” shows under the French. */
  sounds: boolean;
  failed: boolean;
};
let voice: Voice = { playing: null, seconds: null, slow: false, sounds: true, failed: false };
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

/** The two switches stay as the learner left them. */
const KEY = "speako.voice";
let restored = false;

function restore() {
  if (restored) return;
  restored = true;
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (typeof kept !== "object" || kept === null) return;
    const { slow, sounds } = kept as Partial<Voice>;
    set({ slow: slow === true, sounds: sounds !== false });
  } catch {
    // Storage is blocked or holds something else. The switches start as usual.
  }
}

function keep() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ slow: voice.slow, sounds: voice.sounds }));
  } catch {
    // They still work, they just aren't remembered.
  }
}

export function setSlow(slow: boolean) {
  if (audio) audio.playbackRate = slow ? SLOW : 1;
  set({ slow });
  keep();
}

export function setSounds(sounds: boolean) {
  set({ sounds });
  keep();
}

export const useVoice = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f);
      restore();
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
