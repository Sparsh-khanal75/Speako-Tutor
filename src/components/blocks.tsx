"use client";

import { Fragment } from "react";
import { Noun, Sentence, SpeakerIcon, typeset } from "./french";
import { Person, PictureView } from "./pictures";
import { plain } from "@/content/spoken";
import type { Block, Tone, Word } from "@/content/types";
import { useSay } from "@/lib/speech";

const key: [Tone, string][] = [["m", "masculine"], ["f", "feminine"], ["p", "plural"], ["v", "verb"], ["n", "not"]];

export function ColourKey() {
  return (
    <ul aria-label="What the colours mean" className="flex flex-wrap gap-2">
      {key.map(([tone, name]) => <li key={tone} data-tone={tone}><span className="mark px-2! font-semibold">{name}</span></li>)}
    </ul>
  );
}

/** French with its [marked] parts in colour. */
function Marked({ children }: { children: string }) {
  if (!children.includes("[")) return <Noun>{children}</Noun>;
  return typeset(children).split(/[[\]]/).map((part, i) => (i % 2 ? <span key={i} className="mark">{part}</span> : <Fragment key={i}>{part}</Fragment>));
}

/** A coloured block that says its French when touched. */
function Card({ word, tone, label, before, center }: { word: Word; tone?: Tone; label?: string; before?: React.ReactNode; center?: boolean }) {
  return (
    <button type="button" data-tone={tone} {...useSay(plain(word.fr))}
      className={`card say h-full ${center ? "flex-col items-center text-center" : "items-start"}`}>
      {before}
      <span className={center ? "" : "min-w-0 flex-1"}>
        {label && <span className="mb-1 block text-[15px] leading-snug font-semibold text-(--word)">{label}</span>}
        <span lang="fr" translate="no" className="block text-lg leading-snug font-semibold"><Marked>{word.fr}</Marked></span>
        <span className="mt-0.5 block leading-snug">{word.en}</span>
      </span>
      {!center && <SpeakerIcon className="mt-0.5" />}
    </button>
  );
}

/** A line inside a frame, French left and English right. */
function Row({ word, before }: { word: Word; before?: React.ReactNode }) {
  return (
    <button type="button" className="row say h-full items-center" {...useSay(plain(word.fr))}>
      {before}
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6">
        <span lang="fr" translate="no" className="text-lg leading-snug font-semibold"><Marked>{word.fr}</Marked></span>
        <span className="text-soft">{word.en}</span>
      </span>
      <SpeakerIcon />
    </button>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "letters":
      return (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {block.letters.map((l) => (
            <li key={l.letter}>
              <Card word={{ fr: l.fr, en: l.en }} center tone={"AEIOUY".includes(l.letter) ? "c" : "a"}
                before={<span aria-hidden className="text-4xl leading-none font-semibold text-(--word) [font-stretch:118%]">{l.letter}</span>} />
            </li>
          ))}
        </ul>
      );
    case "pattern":
      return (
        <div className="frame mt-6">
          <ol className="flex flex-wrap items-stretch gap-2 bg-panel p-4 sm:p-5">
            {block.parts.map((p, i) => {
              const [, sign, text] = /^([=→]) (.*)/.exec(p.text) ?? ["", "+", p.text];
              return (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-xl font-semibold text-soft">{sign}</span>}
                  <span data-tone={p.tone} className={`flex h-full flex-col justify-center rounded-xl px-4 py-2 text-center ${p.tone ? "bg-(--mark) text-(--on-mark)" : "bg-paper"}`}>
                    <span lang="fr" translate="no" className="text-xl leading-snug font-semibold">{text}</span>
                    {p.label && <span className="text-[15px] leading-snug">{p.label}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
          <ul className="divide-y divide-hair border-t border-hair">
            {block.examples.map((w) => <li key={w.fr}><Row word={w} /></li>)}
          </ul>
        </div>
      );
    case "cards":
      return block.question ? (
        <div className="mt-6">
          <p className="w-fit rounded-xl bg-ink px-5 py-3 text-lg leading-snug font-semibold text-canvas">{block.question}</p>
          <ul className="ml-6">
            {block.cards.map((c) => (
              <li key={c.label + c.fr} className="relative pt-3 pl-8 not-last:before:absolute not-last:before:top-0 not-last:before:left-0 not-last:before:h-full not-last:before:border-l-2 not-last:before:border-line after:absolute after:top-0 after:left-0 after:h-[calc(50%+6px)] after:w-8 after:rounded-bl-xl after:border-b-2 after:border-l-2 after:border-line">
                <Card word={c} tone={c.tone} label={c.label} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className={`mt-6 grid gap-3 sm:grid-cols-2 ${block.cards.length % 6 === 3 ? "md:grid-cols-3" : ""}`}>
          {block.cards.map((c) => <li key={c.label + c.fr}><Card word={c} tone={c.tone} label={c.label} /></li>)}
        </ul>
      );
    case "verb":
      return (
        <div className="frame mt-6" data-tone="v">
          <p className="bg-(--mark) px-5 py-2 font-semibold text-(--on-mark)">{block.en}</p>
          <ul className="grid gap-px bg-hair sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
            {block.forms.map((w) => <li key={w.fr} className="bg-paper"><Row word={w} /></li>)}
          </ul>
        </div>
      );
    case "line":
      return (
        <ol className="frame mt-6 p-3 sm:flex sm:px-2 sm:py-5">
          {block.points.map((w) => <Point key={w.fr} word={w} tone={w.tone ?? "a"} />)}
        </ol>
      );
    case "pictures":
      return (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {block.items.map((w) => (
            <li key={w.fr} className="[&>button]:border-hair [&>button]:bg-paper"><Card word={w} center before={<PictureView picture={w.picture} />} /></li>
          ))}
        </ul>
      );
    case "body":
      return (
        <div className="frame mt-6 items-center sm:flex">
          <div className="p-6 sm:px-8"><Person dots={block.parts.map((p) => p.at)} /></div>
          <ol className="min-w-0 flex-1 divide-y divide-hair border-hair max-sm:border-t sm:border-l">
            {block.parts.map((w, i) => (
              <li key={w.fr}>
                <Row word={w} before={<span className="grid size-7 shrink-0 place-items-center rounded-full bg-marigold leading-none font-semibold text-[#14213d]">{i + 1}</span>} />
              </li>
            ))}
          </ol>
        </div>
      );
    case "tip":
      return (
        <div data-unit="sun" className="mt-6 flex gap-4 rounded-2xl bg-(--unit) p-5">
          <svg aria-hidden viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8.5 16.5a6.5 6.5 0 1 1 7 0V18h-7ZM10 21.5h4" fill="var(--marigold)" />
          </svg>
          <p className="min-w-0 text-lg text-pretty"><Sentence>{block.text}</Sentence></p>
        </div>
      );
  }
}

/** One stop on a line: down the page on a phone, across it on a wider screen. */
function Point({ word, tone }: { word: Word; tone: Tone }) {
  return (
    <li data-tone={tone} className="relative flex min-w-0 flex-1 before:absolute before:bg-line max-sm:before:inset-y-0 max-sm:before:left-[23px] max-sm:before:w-0.5 max-sm:first:before:top-1/2 max-sm:last:before:bottom-1/2 sm:before:inset-x-0 sm:before:top-[19px] sm:before:h-0.5 sm:first:before:left-1/2 sm:last:before:right-1/2">
      <button type="button" {...useSay(plain(word.fr))}
        className="say flex min-h-14 w-full items-center gap-4 rounded-xl px-3 text-start sm:flex-col sm:gap-2 sm:px-1 sm:py-2 sm:text-center">
        <span aria-hidden className="size-6 shrink-0 rounded-full border-4 border-paper bg-(--mark)" />
        <span className="min-w-0">
          <span lang="fr" translate="no" className="block leading-snug font-semibold"><Marked>{word.fr}</Marked></span>
          <span className="block leading-snug text-soft">{word.en}</span>
        </span>
      </button>
    </li>
  );
}
