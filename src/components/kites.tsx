"use client";

import { speak, useSay } from "@/lib/speech";

/** Touch a kite: it says its word and swoops on its string. */
function Kite({ x, y, s, string, top, bottom, word, ink }: {
  x: number; y: number; s: number; string: string; top: string; bottom: string; word: string; ink: string;
}) {
  const say = useSay(word);
  return (
    <g role="button" tabIndex={0} aria-label={`Hear ${word}`} className="swing group cursor-pointer outline-none" {...say}
      style={{ ...say.style, animationDelay: say["data-saying"] ? undefined : `${x / 3}ms` }}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        speak(word);
      }}>
      <path d={string} fill="none" stroke="var(--ink)" strokeWidth="1.5" opacity=".7" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M0-90 78 0 0 104-78 0Z" fill={bottom} />
        <path d="M0-90 78 0H-78Z" fill={top} />
        <path d="M0-90V0M-78 0Q0-44 78 0" fill="none" stroke="#14213d" strokeWidth="2.5" opacity=".4" />
        <path d="M0 104-15 128H15Z" fill={top} />
        <path d="M0-90 78 0 0 104-78 0Z" fill="none" stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round"
          className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-playing:opacity-100" />
        <text y="29" textAnchor="middle" fill={ink} fontSize="25" fontWeight="600">{word}</text>
      </g>
    </g>
  );
}

export function Kites() {
  return (
    <svg viewBox="0 0 640 480" role="group" aria-label="Kites that say their word when touched" className="block h-auto w-full overflow-visible">
      <Kite x={345} y={90} s={0.72} string="M345 165Q352 330 412 428" top="#ffffff" bottom="#f9b233" word="salut" ink="#14213d" />
      <Kite x={185} y={190} s={1.25} string="M185 320Q250 410 412 428" top="#f9b233" bottom="#c5162e" word="bonjour" ink="#ffffff" />
      <Kite x={505} y={190} s={0.98} string="M505 292Q490 370 412 428" top="#c5162e" bottom="#ffffff" word="merci" ink="#14213d" />
      <g aria-hidden>
        <path d="M-2000 452H-300Q-90 462 0 440Q110 350 220 400T420 385T640 350Q800 320 960 380T2640 420V481H-2000Z" fill="var(--hill-far)" />
        <path d="M-2000 466H-300Q-60 478 90 440T330 432T640 415Q900 390 1200 430T2640 440V481H-2000Z" fill="var(--hill)" />
        <g fill="var(--ink)">
          <circle cx="404" cy="405" r="8" />
          <path d="M396 415h16l4 26h-22z" />
          <path d="M408 418 414 427" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/** One lesson's kite, in the colour of its unit. An outline until the lesson is reached. */
export function KiteMark({ state = "open", className = "" }: { state?: "open" | "done" | "later"; className?: string }) {
  const later = state === "later";
  return (
    <svg aria-hidden viewBox="0 0 48 56" className={`shrink-0 ${className}`}>
      <path d="M24 2 46 25 24 54 2 25Z" fill={later ? "var(--paper)" : "var(--deep)"} stroke={later ? "var(--line)" : "none"} strokeWidth="1.5" />
      {!later && <path d="M24 2 46 25H2Z" fill="var(--marigold)" />}
      {state === "done"
        ? <path d="m15 30 7 7 12-13" fill="none" stroke="var(--paper)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M24 2V54M2 25Q24 13 46 25" fill="none" stroke={later ? "var(--line)" : "#14213d"} strokeWidth="1.25" opacity={later ? 1 : 0.45} />}
    </svg>
  );
}

export type Flight = { colour: string; lessons: ("open" | "done" | "later")[] }[];

/** The whole course in the air: one string for each unit, one kite for each lesson. */
export function Flight({ units, className = "" }: { units: Flight; className?: string }) {
  return (
    <svg aria-hidden viewBox="-350 -392 700 392" className={`block h-auto w-full ${className}`}>
      {units.map((u, i) => {
        // Each string leans from the hand at 0,0 and bends a little with the wind.
        const spots = u.lessons.map((_, j) => {
          const lean = -69 + (138 / (units.length - 1)) * i + (j - 2) * 2;
          const far = 108 + j * 20 + j * j * 7.5;
          const a = (lean * Math.PI) / 180;
          return { lean, x: Math.round(Math.sin(a) * far), y: Math.round(-Math.cos(a) * far), size: 0.5 + j * 0.21 };
        });
        return (
          <g key={u.colour} data-unit={u.colour}>
            <polyline points={["0,0", ...spots.map((s) => `${s.x},${s.y}`)].join(" ")} fill="none" stroke="var(--line)" strokeWidth="1" />
            {spots.map((s, j) => {
              const state = u.lessons[j];
              return (
                <g key={j} transform={`translate(${s.x} ${s.y}) rotate(${Math.round(s.lean)}) scale(${s.size})`}>
                  <path d="M0-26 19-6 0 28-19-6Z" fill={state === "later" ? "var(--unit)" : "var(--deep)"} stroke="var(--deep)" strokeWidth="1.25" strokeLinejoin="round" />
                  {state !== "later" && <path d="M0-26 19-6H-19Z" fill="var(--marigold)" />}
                  {state === "later" && <path d="M0-26V28M-19-6Q0-16 19-6" fill="none" stroke="var(--deep)" strokeWidth="1" opacity=".6" />}
                  {state === "open" && <path d="M0-35 27-6 0 39-27-6Z" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export function Chevron() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-soft" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
