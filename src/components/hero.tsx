"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Point, Stage } from "@/lib/scene";
import { speak, useSay, useVoice } from "@/lib/speech";
import apartPicture from "@/app/pictures/apart.webp";
import { SpeakerIcon } from "./french";

const parts = [
  ["The French", "Short lines you will use in real life."],
  ["How to say it", "Spelled with English letters, under every line."],
  ["What it means", "In English, with Nepali where it is closer."],
  ["The voice", "Touch a line and it is read to you, slowly if you like."],
];

/** Whether this browser should get the moving scene. Everyone else keeps the pictures. */
function canPlay() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !connection?.saveData && Boolean(document.createElement("canvas").getContext("webgl2"));
}

/**
 * The opening of the home page: one camera shot through a dark field of letters to a paper kite, which comes apart.
 * It starts as plain text and pictures. The scene loads after that, and scrolling moves its camera.
 */
export function Hero({ first }: { first: string }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const kite = useRef<HTMLDivElement>(null);
  const apart = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const opening = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const threads = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [live, setLive] = useState(false);
  const { playing } = useVoice();
  const bonjour = useSay("bonjour");

  useEffect(() => {
    const labels = list.current;
    const words = opening.current;
    // A very short window has no room for words and scene together.
    const room = matchMedia("(min-height: 480px)");
    let gone = false;
    let idle: ReturnType<typeof setTimeout>;

    function begin() {
      clearTimeout(idle);
      if (!room.matches) return end();
      idle = setTimeout(async () => {
        if (stage.current || !canPlay()) return;
        const scene = await import("@/lib/scene").catch(() => null);
        // The longer page would push away what someone further down is reading.
        if (!scene || !room.matches || stage.current || gone || !canvas.current || scrollY > innerHeight / 2) return;
        try {
          const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
          stage.current = scene.makeStage(canvas.current, still, tie);
          setLive(true);
        } catch {
          // No 3D after all. The pictures stay.
        }
      }, 300);
    }
    function end() {
      stage.current?.dispose();
      stage.current = null;
      labels?.style.removeProperty("opacity");
      words?.removeAttribute("style");
      setLive(false);
    }

    /** Keeps the page in step with the picture: the first words leave with the camera, and a thread ties each part of the kite to its label. */
    function tie(moment: number, at: Point[], open: number) {
      const box = canvas.current?.getBoundingClientRect();
      if (!box || !threads.current || !list.current || !opening.current) return;
      const here = Math.min(1, Math.max(0, 1.1 - moment * 11));
      opening.current.style.opacity = String(here);
      opening.current.style.pointerEvents = here < 0.5 ? "none" : "";
      threads.current.style.opacity = String(Math.max(0, open * 4 - 3));
      list.current.style.opacity = String(Math.min(1, Math.max(0, open * 2 - 0.6)));
      const across = box.width >= box.height;
      [...threads.current.children].forEach((thread, i) => {
        const label = list.current!.children[i].getBoundingClientRect();
        const from = across ? at[i].y : at[i].x;
        const to = across ? label.top - box.top : label.left - box.left;
        const long = Math.max(0, to - from - 12);
        (thread as HTMLElement).style.cssText = across
          ? `left:${at[i].x}px;top:${from + 6}px;width:1px;height:${long}px`
          : `left:${from + 6}px;top:${at[i].y}px;width:${long}px;height:1px`;
      });
    }

    begin();
    room.addEventListener("change", begin);
    return () => {
      gone = true;
      clearTimeout(idle);
      room.removeEventListener("change", begin);
      end();
    };
  }, []);

  useEffect(() => {
    const scene = stage.current;
    if (!live || !scene) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function follow() {
      if (!root.current || !kite.current || !apart.current) return;
      const start = root.current.getBoundingClientRect().top;
      const touch = kite.current.getBoundingClientRect().top;
      const open = apart.current.getBoundingClientRect().top;
      let moment;
      if (open <= 0) moment = 2 + Math.min(1, -open / ((apart.current.offsetHeight - innerHeight) * 0.6));
      else if (touch <= 0) moment = 1 - touch / kite.current.offsetHeight;
      else moment = Math.max(0, 1 - touch / (touch - start));
      if (still) moment = moment < 0.6 ? 0 : moment < 1.7 ? 1 : 3;
      scene!.go(moment);
    }
    function measure() {
      if (!opening.current || !text.current || !list.current) return;
      // Every group of words rests inside a pinned screen, so its place in that screen is where it will be.
      const pinned = list.current.parentElement!;
      const screen = pinned.getBoundingClientRect().top;
      const words = text.current.getBoundingClientRect();
      scene!.around({
        text: { x: words.left, y: words.top - opening.current.getBoundingClientRect().top },
        top: pinned.firstElementChild!.getBoundingClientRect().bottom - screen + 16,
        bottom: list.current.getBoundingClientRect().top - screen - 36,
        labels: [...list.current.children].map((li) => {
          const r = li.getBoundingClientRect();
          return { x: r.left + Math.min(r.width, 110) / 2, y: r.top - screen + r.height / 2 };
        }),
      });
      follow();
    }
    /** The kite itself can be touched. The button does the same for keyboards and screen readers. */
    function touch(e: MouseEvent) {
      const box = canvas.current?.getBoundingClientRect();
      const free = e.target instanceof Element && !e.target.closest("a, button");
      const on = Boolean(box && free && scene!.onPaper({ x: e.clientX - box.left, y: e.clientY - box.top }));
      if (e.type === "click" && on) speak("bonjour");
      root.current!.style.cursor = on ? "pointer" : "";
    }

    measure();
    scene.go(0, true);
    follow();
    const watch = new ResizeObserver(measure);
    watch.observe(canvas.current!);
    const page = root.current!;
    page.addEventListener("click", touch);
    page.addEventListener("mousemove", touch);
    addEventListener("scroll", follow, { passive: true });
    return () => {
      watch.disconnect();
      page.removeEventListener("click", touch);
      page.removeEventListener("mousemove", touch);
      removeEventListener("scroll", follow);
    };
  }, [live]);

  useEffect(() => stage.current?.say(playing === "bonjour"), [playing]);

  return (
    <section ref={root} data-live={live || undefined} className="group/hero relative grid overflow-x-clip bg-night dusk">
      <div aria-hidden className="hero-picture pointer-events-none h-svh self-start [grid-area:1/1] group-data-live/hero:sticky group-data-live/hero:top-0 group-data-live/hero:h-lvh">
        <canvas ref={canvas} className="block h-lvh w-full opacity-0 transition-opacity duration-300 group-data-live/hero:opacity-100" />
        <div ref={threads} className="absolute inset-0 opacity-0">
          {parts.map(([title]) => <div key={title} className="absolute bg-marigold" />)}
        </div>
      </div>

      <div className="relative min-w-0 [grid-area:1/1]">
        <div className="group-data-live/hero:h-[230svh]">
          <div
            ref={opening}
            onFocus={() => {
              if (opening.current?.style.pointerEvents) scrollTo(0, 0);
            }}
            className="flex min-h-svh flex-col justify-end group-data-live/hero:sticky group-data-live/hero:top-0"
          >
            <div className="wrap pt-24 pb-10 sm:pb-14">
              <h1 className="max-w-3xl transition-opacity duration-300 group-data-live/hero:opacity-0">Read French, touch it, hear it</h1>
              <p ref={text} className="mt-5 max-w-md text-xl leading-snug text-pretty">
                Short lessons for people who speak Nepali and English, from zero towards the TEF.
              </p>
              <Link href={`/lesson/${first}`} className="btn mt-6 text-lg">Read the first lesson</Link>
              <p className="mt-3 text-soft">No account needed.</p>
            </div>
          </div>
        </div>

        <div ref={kite} className="flex items-end group-data-live/hero:h-svh landscape:items-center">
          <div className="wrap py-12">
            <div className="max-w-sm landscape:max-w-[min(24rem,44vw)]">
              <h2>Touch the paper and it talks</h2>
              <p className="mt-3 text-lg text-pretty">Every French line in a lesson works like this. One touch, and a voice reads it.</p>
              <button type="button" className="say tile mt-5 inline-flex items-center gap-3 font-semibold" {...bonjour}>
                <SpeakerIcon /> Hear <span lang="fr">bonjour</span>
              </button>
            </div>
          </div>
        </div>

        <section ref={apart} className="group-data-live/hero:h-[240svh]">
          <div className="wrap flex flex-col justify-between gap-8 py-12 group-data-live/hero:sticky group-data-live/hero:top-0 group-data-live/hero:h-svh sm:py-14">
            <h2>One lesson, taken apart</h2>
            <Image src={apartPicture} alt="" sizes="(max-width: 1168px) 100vw, 1168px" className="group-data-live/hero:hidden" />
            <ol ref={list} className="grid gap-6 not-group-data-live/hero:md:grid-cols-4 group-data-live/hero:portrait:ml-[50%] group-data-live/hero:portrait:flex-1 group-data-live/hero:portrait:gap-0 group-data-live/hero:landscape:grid-cols-4">
              {parts.map(([title, body]) => (
                <li key={title} className="group-data-live/hero:portrait:self-center">
                  <h3>{title}</h3>
                  <p className="mt-1 leading-snug text-pretty text-soft">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </section>
  );
}
