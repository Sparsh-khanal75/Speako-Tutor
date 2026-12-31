"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Noun, Sentence, Sound, SpeakerIcon, topRow, typeset, Words } from "./french";
import { Person, PictureView } from "./pictures";
import { plain } from "@/content/marks";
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
        <span lang="fr" translate="no" className="block text-lg leading-snug font-semibold"><Marked>{word.fr}</Marked><Sound>{word.sound}</Sound></span>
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
        <span lang="fr" translate="no" className="text-lg leading-snug font-semibold"><Marked>{word.fr}</Marked><Sound>{word.sound}</Sound></span>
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
                  <span data-tone={p.tone} className={`flex h-full flex-col justify-center rounded-(--round) px-4 py-2 text-center ${p.tone ? "bg-(--mark) text-(--on-mark)" : "bg-paper"}`}>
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
          <p className="w-fit rounded-(--round) bg-ink px-5 py-3 text-lg leading-snug font-semibold text-canvas">{block.question}</p>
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
    case "words":
      return <Words words={block.words} />;
    case "text":
      return <p className="mt-6 text-lg text-pretty"><Sentence>{block.text}</Sentence></p>;
    case "table": {
      const count = block.heads.length;
      const longest = Math.max(...block.rows.flatMap((r) => r.cells.flatMap((c) => c.split(" ").map((w) => w.length))));
      // Long words need more room: one or two labelled columns on a phone, and the English below on a wide screen.
      const fit: Fit = { stack: longest * count > 24 && (longest > 12 ? "max-sm:grid-cols-1" : "max-sm:grid-cols-2"), below: longest * count > 36 };
      const columns = { "--columns": `repeat(${count}, minmax(0, 1fr))` } as React.CSSProperties;
      return (
        <div className="frame mt-6" style={columns}>
          <div className={`grid grid-cols-(--columns) gap-x-2 px-4 py-3 ${topRow} ${fit.stack ? "max-sm:hidden" : ""} ${fit.below ? "sm:pr-13" : "sm:pr-67"}`}>
            {block.heads.map((h, i) => <span key={i} data-tone={h.tone} className={h.tone && "text-(--word)"}>{h.text}</span>)}
          </div>
          <ul className="divide-y divide-hair">
            {block.rows.map((r) => <li key={r.cells.join()}><Forms row={r} heads={block.heads} fit={fit} /></li>)}
          </ul>
        </div>
      );
    }
    case "terms":
      return (
        <dl className="frame mt-6 divide-y divide-hair">
          {block.terms.map((t) => (
            <div key={t.term} className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="text-lg leading-snug font-semibold">
                {t.term}
                {t.nepali && <span lang="ne" className="block text-base font-normal text-soft">{t.nepali}</span>}
              </dt>
              <dd className="text-pretty"><Sentence>{t.meaning}</Sentence></dd>
            </div>
          ))}
        </dl>
      );
    case "mistakes":
      return (
        <ul className="mt-6 grid gap-3">
          {block.items.map((m) => (
            <li key={m.wrong} className="frame">
              <p data-tone="n" className="flex items-center gap-3 px-5 pt-4 text-lg leading-snug">
                <Sign wrong />
                <span className="sr-only">Wrong:</span>
                <s lang="fr" translate="no" className="text-soft decoration-(--mark) decoration-2">{typeset(m.wrong)}</s>
              </p>
              <Row word={{ fr: m.fr, en: "", sound: m.sound }} before={<Sign />} />
              <p className="border-t border-hair px-5 py-3 text-pretty text-soft"><Sentence>{m.why}</Sentence></p>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return <Steps steps={block.steps} />;
    case "check":
      return (
        <div className="frame mt-6">
          <p className={`px-5 py-3 ${topRow}`}>Try it, then touch to see the answer</p>
          <ul className="divide-y divide-hair">
            {block.items.map((c) => (
              <li key={c.question}>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer items-center gap-4 px-5 py-3 text-lg leading-snug hover:bg-panel">
                    <span className="min-w-0 flex-1 text-pretty">{c.question}</span>
                    <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-soft group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                  </summary>
                  <p className="px-5 pb-4 text-lg text-pretty"><Sentence>{c.answer}</Sentence></p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      );
    case "tip":
      return (
        <div data-unit="sun" className="mt-6 flex gap-4 rounded-(--round-lg) bg-(--unit) p-5">
          <svg aria-hidden viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8.5 16.5a6.5 6.5 0 1 1 7 0V18h-7ZM10 21.5h4" fill="var(--marigold)" />
          </svg>
          <p className="min-w-0 text-lg text-pretty"><Sentence>{block.text}</Sentence></p>
        </div>
      );
  }
}

/** Steps to follow. The one you are reading stands out. */
function Steps({ steps }: { steps: string[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [here, setHere] = useState(-1);

  useEffect(() => {
    const items = [...list.current!.children];
    // A thin line across the screen, a little above its middle.
    const line = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const i = items.indexOf(e.target);
        setHere((now) => (e.isIntersecting ? i : now === i ? -1 : now));
      }),
      { rootMargin: "-42% 0px -57%" },
    );
    items.forEach((li) => line.observe(li));
    return () => line.disconnect();
  }, []);

  return (
    <ol ref={list} className="-mx-4 mt-6">
      {steps.map((s, i) => (
        <li key={s} data-here={here === i || undefined} className="step text-lg">
          <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-(--round) bg-ink leading-none font-semibold text-canvas">{i + 1}</span>
          <span className="min-w-0 pt-0.5 text-pretty"><Sentence>{s}</Sentence></span>
        </li>
      ))}
    </ol>
  );
}

type Fit = { stack: string | false; below: boolean };

/** A row of a table: its forms in columns, then the English. */
function Forms({ row, heads, fit }: { row: Word & { cells: string[] }; heads: { text: string; tone?: Tone; label?: boolean }[]; fit: Fit }) {
  // Each sound goes under its own word. An adjective has two: its plurals sound like its singulars.
  const spoken = row.cells.flatMap((c, i) => (heads[i].label || c === "–" ? [] : [i]));
  const parts = spoken.length === 1 ? [row.sound] : (row.sound?.split(", ") ?? []);
  const paired = parts.length === spoken.length || (parts.length === 2 && spoken.length === 4);
  return (
    <button type="button" className="row say items-center px-4!" {...useSay(row.fr)}>
      <span className={`grid min-w-0 flex-1 items-baseline gap-x-4 ${fit.below ? "" : "sm:grid-cols-[minmax(0,1fr)_12.5rem]"}`}>
        <span className="min-w-0">
          <span className={`grid gap-x-2 ${fit.stack ? `gap-y-2 ${fit.stack} sm:grid-cols-(--columns)` : "grid-cols-(--columns)"}`}>
            {row.cells.map((c, i) => {
              const { text, tone, label } = heads[i];
              return (
                <span key={i} data-tone={tone} className={`min-w-0 leading-snug sm:text-lg ${tone ? "text-(--word)" : ""} ${label && fit.stack ? "max-sm:col-span-full" : ""}`}>
                  {fit.stack && !label && <span className="block text-sm text-soft sm:hidden">{text}</span>}
                  <span lang={label ? undefined : "fr"} translate={label ? undefined : "no"} className={label ? "text-base text-soft" : "font-semibold"}>{label ? c : typeset(c)}</span>
                  {paired && <Sound>{parts[spoken.indexOf(i)]}</Sound>}
                </span>
              );
            })}
          </span>
          {!paired && <Sound>{row.sound}</Sound>}
        </span>
        <span className="leading-snug text-soft">{row.en}</span>
      </span>
      <SpeakerIcon />
    </button>
  );
}

/** A cross or a tick. */
function Sign({ wrong }: { wrong?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`size-6 shrink-0 ${wrong ? "text-(--word)" : "text-good"}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={wrong ? "M6 6l12 12M18 6 6 18" : "m5 12.5 5 5 9-11"} />
    </svg>
  );
}

/** One stop on a line: down the page on a phone, across it on a wider screen. */
function Point({ word, tone }: { word: Word; tone: Tone }) {
  return (
    <li data-tone={tone} className="relative flex min-w-0 flex-1 before:absolute before:bg-line max-sm:before:inset-y-0 max-sm:before:left-[23px] max-sm:before:w-0.5 max-sm:first:before:top-1/2 max-sm:last:before:bottom-1/2 sm:before:inset-x-0 sm:before:top-[19px] sm:before:h-0.5 sm:first:before:left-1/2 sm:last:before:right-1/2">
      <button type="button" {...useSay(plain(word.fr))}
        className="say flex min-h-14 w-full items-center gap-4 rounded-(--round) px-3 text-start sm:flex-col sm:gap-2 sm:px-1 sm:py-2 sm:text-center">
        <span aria-hidden className="size-6 shrink-0 rounded-full border-4 border-paper bg-(--mark)" />
        <span className="min-w-0">
          <span lang="fr" translate="no" className="block leading-snug font-semibold"><Marked>{word.fr}</Marked></span>
          <span className="block leading-snug text-soft">{word.en}</span>
        </span>
      </button>
    </li>
  );
}
