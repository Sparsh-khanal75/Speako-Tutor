"use client";

import { useEffect } from "react";
import { splitFrench } from "@/content/marks";
import type { Story, Tone, Word } from "@/content/types";
import { setSlow, setSounds, speak, stop, useSay, useVoice } from "@/lib/speech";

export function SpeakerIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`size-5 shrink-0 text-soft ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor" />
      <path className="wave" d="M15.5 9a4.2 4.2 0 0 1 0 6" />
      <path className="wave" d="M18 6.5a7.8 7.8 0 0 1 0 11" />
    </svg>
  );
}

/** French puts a space before ? ! : and ;. This one keeps them on the line of the word before. */
export const typeset = (french: string) => french.replace(/ (?=[?!:;»])/g, "\u00a0");

/** How to say the French above it. The recording already says it, so screen readers skip this. */
export function Sound({ children }: { children?: string }) {
  return children ? <span aria-hidden translate="no" className="sound">{children}</span> : null;
}

/** French inside a sentence. Touch it to hear it. */
export function French({ children }: { children: string }) {
  return <button type="button" lang="fr" translate="no" className="french say" {...useSay(children)}>{typeset(children)}</button>;
}

const genders: Record<string, Tone> = { un: "m", le: "m", une: "f", la: "f", les: "p", des: "p" };

/** Colours the article, so the gender is easy to see. */
export function Noun({ children }: { children: string }) {
  const [first, ...rest] = typeset(children).split(" ");
  const tone = genders[first];
  if (!tone || rest.length === 0) return typeset(children);
  return <><span className="mark" data-tone={tone}>{first}</span> {rest.join(" ")}</>;
}

/** The dark row on top of a list. */
export const topRow = "dusk bg-night text-[15px] leading-snug font-semibold";

export function Words({ words }: { words: Word[] }) {
  const three = words.every((w) => w.fr.length < 24);
  return (
    <div className="frame mt-6">
      <div className={`flex px-5 py-3 sm:pr-14 ${topRow}`}>
        <div className={`word-line max-sm:flex ${three ? "three" : ""}`}>
          <span>French</span>
          <span className={`sound-head ${three ? "" : "sm:hidden"}`}>How to say it</span>
          <span>Meaning</span>
        </div>
      </div>
      <ul className="divide-y divide-hair">
        {words.map((w) => <li key={w.fr}><WordRow word={w} three={three} /></li>)}
      </ul>
    </div>
  );
}

export function WordRow({ word, three }: { word: Word; three?: boolean }) {
  return (
    <button type="button" className="row say items-center" {...useSay(word.fr)}>
      <span className={`word-line ${three ? "three" : ""}`}>
        <span lang="fr" translate="no" className="text-lg leading-snug font-semibold"><Noun>{word.fr}</Noun>{!three && <Sound>{word.sound}</Sound>}</span>
        {three && <Sound>{word.sound ?? " "}</Sound>}
        <span className="text-soft">{word.en}</span>
      </span>
      <SpeakerIcon />
    </button>
  );
}

/** A sentence with French between *stars*. Punctuation stays on the same line as the French before it. */
export function Sentence({ children }: { children: string }) {
  const parts = splitFrench(children);
  return parts.map((part, i) => {
    if (i % 2 === 0) return i === 0 ? part : part.replace(/^[^\s]+/, "");
    const after = /^[^\s]+/.exec(parts[i + 1])?.[0];
    return <span key={i} className="whitespace-nowrap"><French>{part}</French>{after}</span>;
  });
}

/** A dialogue as a chat, or a text as plain lines. */
export function StoryView({ story }: { story: Story }) {
  const { playing } = useVoice();
  const all = story.lines.map((l) => l.fr);
  const running = playing !== null && all.includes(playing);
  const speakers = [...new Set(story.lines.map((l) => l.who))];
  return (
    <>
      <button type="button" className="tile mt-4 inline-flex items-center gap-3 font-semibold" onClick={() => (running ? stop() : speak(...all))}>
        <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">{running ? <path d="M3 3h10v10H3z" /> : <path d="M4 2v12l10-6z" />}</svg>
        {running ? "Stop" : "Play it all"}
      </button>
      <ol className="mt-6 grid gap-3">
        {story.lines.map((l, i) => (
          <Line key={l.fr} line={l} mine={speakers.indexOf(l.who) > 0}
            name={speakers.length > 1 && story.lines[i - 1]?.who !== l.who ? l.who : undefined} />
        ))}
      </ol>
    </>
  );
}

function Line({ line, mine, name }: { line: Story["lines"][number]; mine: boolean; name?: string }) {
  return (
    <li className={`grid max-w-[88%] ${mine ? "justify-self-end" : "justify-self-start"}`}>
      {name && <span className={`mb-1 px-4 text-sm text-soft ${mine ? "text-end" : ""}`}>{name}</span>}
      <button type="button" data-tone={mine ? "a" : undefined} {...useSay(line.fr)}
        className={`card say items-start rounded-2xl! ${mine ? "rounded-br-sm!" : "rounded-bl-sm! border-hair! bg-paper!"}`}>
        <span className="min-w-0 flex-1">
          <span lang="fr" translate="no" className="block text-lg leading-snug font-semibold">{typeset(line.fr)}<Sound>{line.sound}</Sound></span>
          <span className="mt-1 block leading-snug text-soft">{line.en}</span>
        </span>
        <SpeakerIcon className="mt-0.5" />
      </button>
    </li>
  );
}

function Switch({ label, checked, onChange, className = "" }: { label: string; checked: boolean; onChange: (on: boolean) => void; className?: string }) {
  return (
    <label className="flex min-h-12 w-fit cursor-pointer items-center gap-3 font-semibold">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className={`switch ${className}`} />
      {label}
    </label>
  );
}

export const SlowSwitch = () => <Switch label="Speak slowly" checked={useVoice().slow} onChange={setSlow} />;
export const SoundSwitch = () => <Switch label="Show sounds" checked={useVoice().sounds} onChange={setSounds} className="show-sounds" />;

/** Once per page that speaks: a message when a recording won't load. Silences the voice on leaving. */
export function VoiceStatus() {
  const { failed } = useVoice();
  useEffect(() => stop, []);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-20">
      {failed && (
        <p className="rise mx-auto mb-4 w-fit max-w-[calc(100%-2rem)] rounded-xl bg-ink px-5 py-3 text-canvas">
          That recording didn’t load. Check your connection and touch it again.
        </p>
      )}
    </div>
  );
}

export const VoiceControls = () => <div className="flex flex-wrap gap-x-5"><SlowSwitch /><SoundSwitch /></div>;
