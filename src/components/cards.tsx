"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getLesson, lessons, units } from "@/content/course";
import { speaks } from "@/content/spoken";
import type { Exercise } from "@/content/types";
import { deck, NEW_A_DAY, planDay, schedule, SITTING, withKeptCards, wordId, type Card, type CardLog, type Review } from "@/lib/cards";
import { solution } from "@/lib/grade";
import { keptReviews } from "@/lib/guest";
import { withKept, type Progress } from "@/lib/progress";
import { speak, stop, useSay, useVoice } from "@/lib/speech";
import { useToday } from "@/lib/today";
import { Noun, Sound, SpeakerIcon, typeset, VoiceControls, VoiceStatus, WordRow } from "./french";
import { KiteMark } from "./kites";
import { Bar, KiteProgress } from "./practice-parts";
import { SaveStatus, type Status } from "./save-attempt";
import { Stat } from "./stat";
import { useSync } from "./use-sync";

const some = (n: number) => `${n} ${n === 1 ? "card" : "cards"}`;

/** "tomorrow", "in 3 days", "in 2 weeks" */
function when(day: string, today: string) {
  const days = Math.round((Date.parse(day) - Date.parse(today)) / 864e5);
  if (days <= 1) return "tomorrow";
  if (days < 14) return `in ${days} days`;
  if (days < 60) return `in ${Math.round(days / 7)} weeks`;
  return `in ${Math.round(days / 30)} months`;
}

/** The French a card teaches, or null when there is nothing to say. */
const french = (c: Card) => (c.type === "word" ? c.fr : speaks(c.ex) ? solution(c.ex) : null);

/** signedIn is null while the session is still loading. */
export function Cards({ progress, log, signedIn }: { progress: Progress; log: CardLog; signedIn: boolean | null }) {
  const today = useToday();
  // Reviews from this visit. They stay counted while they move from the browser to the account.
  const [mine, setMine] = useState<Review[]>([]);
  const [sitting, setSitting] = useState<Card[] | null>(null);
  const { attempts, reviews, failed } = useSync(signedIn, sitting !== null);

  // The page stays alive in the background after leaving it. Coming back starts from the overview.
  useEffect(() => () => setSitting(null), []);

  const { read, best } = withKept(progress, attempts, getLesson);
  const all = withKeptCards(log, attempts, [...reviews, ...mine]);
  const cards = deck([...read, ...Object.keys(best)], all.missed);
  const plan = signedIn !== null && today ? planDay(cards, all.reviews, today) : null;

  if (sitting && plan && today) {
    const status: Status = signedIn === false ? "guest" : failed ? "failed" : reviews.length > 0 ? "saving" : "saved";
    const answer = (card: Card, knew: boolean) => {
      const review = { card: card.id, day: today, knew };
      keptReviews.keep(review);
      setMine((m) => [...m, review]);
    };
    return (
      <Sitting key={sitting[0].id} cards={sitting} reviews={all.reviews} today={today} onAnswer={answer} onStop={() => setSitting(null)}>
        <SaveStatus status={status} />
        <Onward plan={plan} today={today} start={setSitting} />
      </Sitting>
    );
  }

  return (
    <main id="main" className="wrap flex-1 pt-10 pb-24 sm:pt-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-end">
        <div>
          <h1>Your cards</h1>
          <div className="min-h-32">{plan && <Overview plan={plan} total={cards.length} today={today ?? ""} start={setSitting} />}</div>
        </div>
        <dl className="frame grid grid-cols-3 divide-x divide-hair">
          <Stat label="still new" value={plan ? cards.length - plan.started : "–"} />
          <Stat label="learning" value={plan ? plan.started - plan.known : "–"} />
          <Stat label="known well" value={plan ? plan.known : "–"} />
        </dl>
      </div>
      <section className="mt-16 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_24rem]">
        <div>
          <h2>How cards work</h2>
          <dl className="mt-6 divide-y divide-hair border-y border-hair">
            {how.map(([title, body]) => (
              <div key={title} className="py-5">
                <dt className="text-xl font-semibold">{title}</dt>
                <dd className="prose mt-1 text-soft">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2>Voice</h2>
          <p className="mt-3 text-soft">The answer is read aloud when you turn a card.</p>
          <div className="mt-3"><VoiceControls /></div>
        </div>
      </section>
    </main>
  );
}

const how = [
  ["They make themselves", "Read a lesson and its words become cards. Miss a practice question and it becomes a card too."],
  ["Say it before you look", "Say the French aloud, then turn the card. If you didn’t know it, say so. That is how the timing gets right."],
  ["They come back when you need them", `A card you know returns after a few days, then weeks, then months. A card you forgot returns in a day or two. You meet up to ${NEW_A_DAY} new ones a day.`],
];

function Overview({ plan, total, today, start }: { plan: ReturnType<typeof planDay>; total: number; today: string; start: (c: Card[]) => void }) {
  if (total === 0) {
    return (
      <>
        <p className="prose mt-3">You have no cards yet. They come from lessons, so read one first.</p>
        <Link href={`/lesson/${lessons[0].id}`} className="btn mt-5">Start: {lessons[0].title}</Link>
      </>
    );
  }
  const ready = plan.due.length + plan.fresh.length;
  if (ready > 0) {
    return (
      <>
        <p className="mt-3 text-lg text-soft">
          {plan.due.length === 0 ? `${some(ready)} for today, all new.` : plan.fresh.length === 0 ? `${some(ready)} to see again today.` : `${some(ready)} for today: ${plan.due.length} to see again and ${plan.fresh.length} new.`}
        </p>
        <Onward plan={plan} today={today} start={start} />
      </>
    );
  }
  return (
    <>
      <p className="mt-3 text-lg text-soft">You’ve done all your cards for today.</p>
      <Onward plan={plan} today={today} start={start} />
    </>
  );
}

/** What to do next: today's cards, then more new ones if wanted, then the lessons. */
function Onward({ plan, today, start }: { plan: ReturnType<typeof planDay>; today: string; start: (c: Card[]) => void }) {
  const ready = [...plan.due, ...plan.fresh];
  const now = ready.slice(0, SITTING);
  const more = plan.later.slice(0, NEW_A_DAY);
  return (
    <>
      {now.length === 0 && plan.next && <p className="mt-3">{some(plan.next.count)} {plan.next.count === 1 ? "comes" : "come"} back {when(plan.next.day, today)}.</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        {now.length > 0 && <button type="button" className="btn" onClick={() => start(now)}>Start {some(now.length)}</button>}
        {now.length === 0 && more.length > 0 && <button type="button" className="tile font-semibold" onClick={() => start(more)}>Learn {more.length} more now</button>}
        {now.length === 0 && <Link href="/learn" className="tile inline-flex items-center font-semibold">See all lessons</Link>}
      </div>
    </>
  );
}

function Sitting({ cards, reviews, today, onAnswer, onStop, children }: {
  cards: Card[]; reviews: Review[]; today: string; onAnswer: (card: Card, knew: boolean) => void; onStop: () => void;
  /** Shown under the result at the end. */
  children: React.ReactNode;
}) {
  // Cards still to be known. A forgotten one goes to the back.
  const [queue, setQueue] = useState(cards);
  const [turn, setTurn] = useState(0);
  const [turned, setTurned] = useState(false);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const sounds = useSounds();
  const heading = useRef<HTMLHeadingElement>(null);
  const back = useRef<HTMLDivElement>(null);

  // Keyboard and screen reader users follow along: to the new card, then to its answer.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [turn]);
  useEffect(() => {
    if (turned) back.current?.focus({ preventScroll: true });
  }, [turned]);

  const card = queue[0];
  if (!card) return <Done cards={cards} first={first} sounds={sounds} heading={heading}>{children}</Done>;

  const again = Object.hasOwn(first, card.id);
  const before = reviews.filter((r) => r.card === card.id);
  const next = schedule(again ? before : [...before, { card: card.id, day: today, knew: true }]);

  function show() {
    setTurned(true);
    const fr = french(card);
    if (fr) speak(fr);
  }

  function rate(knew: boolean) {
    stop();
    if (!again) {
      setFirst({ ...first, [card.id]: knew });
      onAnswer(card, knew);
    }
    setQueue(knew ? queue.slice(1) : [...queue.slice(1), card]);
    setTurned(false);
    setTurn(turn + 1);
  }

  return (
    <div className="flex flex-1 flex-col">
      <main id="main" className="flex-1">
        <div data-unit="sky" className="overflow-x-clip bg-(--unit)">
          <div className="wrap flex max-w-3xl! items-center gap-8 py-2">
            <button type="button" className="min-h-12 font-semibold underline underline-offset-4" onClick={onStop}>Stop here</button>
            <KiteProgress label="Cards done" done={cards.length - queue.length} total={cards.length} />
          </div>
        </div>
        <div className="wrap max-w-3xl! py-6 sm:py-10">
          <article key={turn} data-unit={units.find((u) => u.lessons.includes(card.lesson))?.colour} className="overflow-hidden rounded-3xl border border-hair bg-paper shadow-(--rise)">
            <div className="grid min-h-52 content-center gap-3 bg-(--unit) p-6 sm:p-10">
              <h1 ref={heading} tabIndex={-1} className="text-3xl! outline-none sm:text-4xl!">{card.type === "word" ? card.en : card.ex.prompt}</h1>
              {card.type === "word" ? <p>Say it in French.</p> : <Question ex={card.ex} />}
            </div>
            <div ref={back} tabIndex={-1} className="min-h-40 p-6 outline-none sm:px-10">
              {turned ? <div className="rise"><Answer card={card} sounds={sounds} /></div> : (
                <p className="text-soft">{again ? "You forgot this one a moment ago." : `From the lesson “${card.lesson.title}”.`}</p>
              )}
            </div>
          </article>
        </div>
      </main>
      <Bar>
        {turned ? (
          <div className="grid w-full grid-cols-2 gap-3">
            <button type="button" className="tile border-transparent! bg-bad-bg! py-3 text-center text-bad" onClick={() => rate(false)}>
              <span className="block text-lg font-semibold">I forgot</span>
              <span className="block leading-tight">see it again now</span>
            </button>
            <button type="button" className="tile border-transparent! bg-good-bg! py-3 text-center text-good" onClick={() => rate(true)}>
              <span className="block text-lg font-semibold">I knew it</span>
              <span className="block leading-tight">back {next ? when(next.due, today) : "soon"}</span>
            </button>
          </div>
        ) : <button type="button" className="btn w-full" onClick={show}>Show the answer</button>}
      </Bar>
      <VoiceStatus />
    </div>
  );
}

/** What the learner needs from a missed exercise to answer it again. */
function Question({ ex }: { ex: Exercise }) {
  switch (ex.type) {
    case "gap": return <p lang="fr" translate="no" className="text-xl font-semibold">{typeset(`${ex.before}____${ex.after}`)}</p>;
    case "choice": return <ul className="grid gap-1 text-lg">{ex.options.map((o) => <li key={o}>{typeset(o)}</li>)}</ul>;
    case "match": return <ul lang="fr" translate="no" className="grid gap-1 text-lg font-semibold">{ex.pairs.map(([fr]) => <li key={fr}>{typeset(fr)}</li>)}</ul>;
    case "listen": return <Hear text={ex.audio} />;
    case "order": return <p>Say it in French.</p>;
  }
}

function Hear({ text }: { text: string }) {
  return <button type="button" className="btn w-fit" onClick={() => speak(text)}>Play</button>;
}

function Answer({ card, sounds }: { card: Card; sounds: Record<string, string> }) {
  const fr = french(card);
  return (
    <>
      {fr ? <Spoken fr={fr} sound={sounds[wordId(fr)]} /> : card.type === "missed" && card.ex.type === "match" ? (
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-lg">
          {card.ex.pairs.map(([left, right]) => (
            <div key={left} className="contents"><dt lang="fr" translate="no" className="font-semibold">{typeset(left)}</dt><dd>{typeset(right)}</dd></div>
          ))}
        </dl>
      ) : card.type === "missed" && <p className="text-2xl font-semibold">{solution(card.ex)}</p>}
      {card.type === "missed" && <p className="prose mt-4 text-soft">{card.ex.why}</p>}
    </>
  );
}

function Spoken({ fr, sound }: { fr: string; sound?: string }) {
  const { sounds } = useVoice();
  return (
    <button type="button" className="say -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-xl px-3 py-2 text-start hover:bg-panel" {...useSay(fr)}>
      <span className="min-w-0 flex-1">
        <span lang="fr" translate="no" className="block text-2xl leading-snug font-semibold sm:text-3xl"><Noun>{fr}</Noun></span>
        {sounds && <Sound>{sound}</Sound>}
      </span>
      <SpeakerIcon className="size-6!" />
    </button>
  );
}

function Done({ cards, first, sounds, heading, children }: {
  cards: Card[]; first: Record<string, boolean>; sounds: Record<string, string>; heading: React.RefObject<HTMLHeadingElement | null>; children: React.ReactNode;
}) {
  const forgot = cards.filter((c) => !first[c.id]);
  return (
    <main id="main" className="wrap max-w-3xl! flex-1 py-12">
      <KiteMark state="done" className="launch h-24 w-20" />
      <h1 ref={heading} tabIndex={-1} className="mt-4 outline-none">{some(cards.length)} done</h1>
      <p className="mt-3 text-xl">{forgot.length === 0 ? "You knew all of them." : `You knew ${cards.length - forgot.length} of ${cards.length} straight away.`}</p>
      {children}
      {forgot.length > 0 && (
        <>
          <h2 className="mt-12">You’ll see these again soon</h2>
          <ul className="frame mt-4 divide-y divide-hair">
            {forgot.map((c) => {
              const fr = french(c);
              const en = c.type === "word" ? c.en : c.ex.why;
              return <li key={c.id}>{fr ? <WordRow word={{ fr, en, sound: sounds[wordId(fr)] }} /> : <p className="px-5 py-3">{c.type === "missed" && solution(c.ex)}</p>}</li>;
            })}
          </ul>
        </>
      )}
      <VoiceStatus />
    </main>
  );
}

/** How to say the French. The cards work without it, so a failed load is no trouble. */
function useSounds() {
  const [sounds, setSounds] = useState<Record<string, string>>({});
  useEffect(() => {
    let gone = false;
    fetch("/cards/sounds").then((r) => (r.ok ? r.json() : {})).then((s) => { if (!gone) setSounds(s); }).catch(() => {});
    return () => { gone = true; };
  }, []);
  return sounds;
}
