"use client";

import { useRef, useState } from "react";
import type { Answer, Exercise } from "@/content/types";
import { recording } from "@/lib/recording";
import { SLOW } from "@/lib/speech";

type Of<T extends Exercise["type"]> = Extract<Exercise, { type: T }>;
type Props<T extends Exercise["type"]> = {
  ex: Of<T>;
  locked: boolean;
  /** Called with null while the answer is incomplete. */
  onChange: (a: Answer | null) => void;
  /** Moves on without marking the question. */
  onSkip: () => void;
};

export function ExerciseInput({ ex, ...rest }: Props<Exercise["type"]>) {
  switch (ex.type) {
    case "choice": return <Options options={ex.options} label={ex.prompt} {...rest} />;
    case "listen": return <Listen ex={ex} {...rest} />;
    case "gap": return <Gap ex={ex} {...rest} />;
    case "order": return <Order ex={ex} {...rest} />;
    case "match": return <Match ex={ex} {...rest} />;
  }
}

function Options({ options, label, locked, onChange }: Omit<Props<"choice">, "ex" | "onSkip"> & { options: string[]; label: string }) {
  const [picked, setPicked] = useState<string>();
  return (
    <div role="group" aria-label={label} className="grid gap-3">
      {options.map((o) => (
        <button key={o} type="button" className="tile text-lg" aria-pressed={picked === o} disabled={locked}
          onClick={() => { setPicked(o); onChange(o); }}>
          {o}
        </button>
      ))}
    </div>
  );
}

function Listen({ ex, onSkip, ...rest }: Props<"listen">) {
  const audio = useRef<HTMLAudioElement>(null);
  const [failed, setFailed] = useState(false);

  function play(rate: number) {
    const a = audio.current;
    if (!a) return;
    a.currentTime = 0;
    a.playbackRate = rate;
    // A load error is reported by onError. Pressing play twice quickly also rejects, harmlessly.
    a.play().catch(() => {});
  }

  return (
    <>
      <audio ref={audio} src={recording(ex.audio)} preload="auto" onError={() => setFailed(true)} />
      {failed ? (
        <div role="alert" className="mb-6 rounded-(--round) bg-panel px-5 py-4">
          <p>The recording didn’t load. If you skip this question, it won’t count in your score.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" className="tile font-semibold" onClick={() => { setFailed(false); audio.current?.load(); }}>Try again</button>
            {!rest.locked && <button type="button" className="tile font-semibold" onClick={onSkip}>Skip question</button>}
          </div>
        </div>
      ) : (
        <div className="mb-6 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => play(1)}>Play</button>
          <button type="button" className="tile" onClick={() => play(SLOW)}>Play slowly</button>
        </div>
      )}
      <Options options={ex.options} label={ex.prompt} {...rest} />
    </>
  );
}

const ACCENTS = ["é", "è", "ê", "à", "â", "ç", "î", "ô", "û", "œ"];

function Gap({ ex, locked, onChange }: Props<"gap">) {
  const [value, setValue] = useState("");
  const set = (v: string) => { setValue(v); onChange(v.trim() ? v : null); };
  return (
    <>
      <p lang="fr" className="text-2xl leading-loose">
        {ex.before}
        <input id="gap" aria-label="Missing word" value={value} readOnly={locked} autoFocus maxLength={60}
          autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false}
          onChange={(e) => set(e.target.value)}
          className="mx-1 w-36 rounded-(--round) border border-line bg-paper px-3 text-center" />
        {ex.after}
      </p>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Accented letters">
        {ACCENTS.map((c) => (
          <button key={c} type="button" className="tile min-w-12 text-center!" disabled={locked}
            onClick={() => {
              const el = document.getElementById("gap") as HTMLInputElement;
              const at = el.selectionStart ?? value.length;
              set(value.slice(0, at) + c + value.slice(el.selectionEnd ?? at));
              el.focus();
              requestAnimationFrame(() => el.setSelectionRange(at + 1, at + 1));
            }}>
            {c}
          </button>
        ))}
      </div>
    </>
  );
}

function Order({ ex, locked, onChange }: Props<"order">) {
  // Tiles are tracked by position, so a repeated word would still work.
  const [used, setUsed] = useState<number[]>([]);
  const set = (next: number[]) => {
    setUsed(next);
    onChange(next.length ? next.map((i) => ex.tiles[i]) : null);
  };
  return (
    <div lang="fr">
      <div role="group" aria-label="Your sentence" className="flex min-h-20 flex-wrap items-center gap-2 border-b-2 border-line pb-4">
        {used.length === 0 && <span lang="en" className="text-soft">Tap the words in order</span>}
        {used.map((i) => (
          <button key={i} type="button" className="tile text-lg" disabled={locked} aria-label={`Remove ${ex.tiles[i]}`}
            onClick={() => set(used.filter((x) => x !== i))}>
            {ex.tiles[i]}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Words to use" className="mt-6 flex flex-wrap gap-2">
        {ex.tiles.map((t, i) => (
          <button key={i} type="button" disabled={locked || used.includes(i)} onClick={() => set([...used, i])}
            className={`tile text-lg ${used.includes(i) ? "invisible" : ""}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function Match({ ex, locked, onChange }: Props<"match">) {
  const [chosen, setChosen] = useState<(string | undefined)[]>(() => ex.pairs.map(() => undefined));
  const [active, setActive] = useState(0);
  const meanings = ex.pairs.map(([, en]) => en).sort();

  const pick = (en: string) => {
    const next = chosen.map((c) => (c === en ? undefined : c));
    next[active] = en;
    setChosen(next);
    const free = next.findIndex((c) => !c);
    if (free >= 0) setActive(free);
    onChange(free < 0 ? (next as string[]) : null);
  };

  return (
    <div className="grid gap-6">
      <div role="group" aria-label="French words" className="grid gap-3">
        {ex.pairs.map(([fr], i) => (
          <button key={fr} type="button" disabled={locked} aria-pressed={!locked && active === i} onClick={() => setActive(i)}
            className="tile flex flex-wrap justify-between gap-x-4 text-lg">
            <strong lang="fr">{fr}</strong>
            <span className={chosen[i] ? "" : "text-soft"}>{chosen[i] ?? (active === i ? "Pick a meaning below" : "…")}</span>
          </button>
        ))}
      </div>
      <div role="group" aria-label="Meanings" className="flex flex-wrap gap-2">
        {meanings.map((en) => (
          <button key={en} type="button" disabled={locked} onClick={() => pick(en)}
            className={`tile ${chosen.includes(en) ? "opacity-60" : ""}`}>
            {en}
          </button>
        ))}
      </div>
    </div>
  );
}
