import { useSyncExternalStore } from "react";

/** Where the recording of a French sentence lives. Changing the sentence needs a new recording. */
export const recording = (text: string) =>
  `/audio/${text
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}.mp3`;

const synth = () => (typeof window !== "undefined" ? window.speechSynthesis : undefined);
const frenchVoice = () => synth()?.getVoices().find((v) => v.lang.toLowerCase().startsWith("fr"));

/** True once the browser reports a French voice. Many load voices late. */
export const useFrenchVoice = () =>
  useSyncExternalStore(
    (f) => {
      const s = synth();
      s?.addEventListener?.("voiceschanged", f);
      return () => s?.removeEventListener?.("voiceschanged", f);
    },
    () => Boolean(frenchVoice()),
    () => false,
  );

export function say(text: string, rate = 0.9) {
  const s = synth();
  const voice = frenchVoice();
  if (!s || !voice) return;
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  s.speak(u);
}
