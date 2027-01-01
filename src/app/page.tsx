import Link from "next/link";
import { StoryView, VoiceControls, VoiceStatus } from "@/components/french";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Chevron, KiteMark } from "@/components/kites";
import { lessons, units } from "@/content/course";
import { storySounds } from "@/content/sounds";
import { stories } from "@/content/stories";
import type { Tone } from "@/content/types";

const reasons = [
  {
    title: "Your English helps",
    body: "Nation, important and possible are the same words in French. You start with a vocabulary you never had to learn.",
  },
  {
    title: "So does your Nepali",
    body: "You already choose between तिमी and तपाईं, so tu and vous make sense from the first lesson.",
  },
  {
    title: "The TEF is the goal",
    body: "You read and listen first. Practice for the exam’s reading, writing and speaking tasks is planned next.",
  },
];

const colours: { tone: Tone; name: string; before: string; mark: string; after: string }[] = [
  { tone: "m", name: "Blue is masculine", before: "", mark: "le", after: " livre" },
  { tone: "f", name: "Red is feminine", before: "", mark: "la", after: " table" },
  { tone: "p", name: "Yellow is plural", before: "", mark: "les", after: " livres" },
  { tone: "v", name: "Green is the verb", before: "nous parl", mark: "ons", after: "" },
];

export default function Home() {
  return (
    <>
      <Header over />
      <main id="main" className="flex-1">
        <Hero first={lessons[0].id} />

        <div className="wrap grid gap-x-16 gap-y-20 py-20 md:grid-cols-2 md:py-32">
          <section>
            <h2>Touch a line of this talk</h2>
            <p className="mt-3 text-lg text-pretty text-soft">The grey line shows how to say it.</p>
            <div className="mt-2"><VoiceControls /></div>
            <StoryView story={storySounds(stories["say-hello"])} />
            <VoiceStatus />
          </section>
          <section className="self-start md:sticky md:top-8">
            <h2>Built on what you know</h2>
            <dl className="mt-6 divide-y divide-hair border-y border-hair">
              {reasons.map((r) => (
                <div key={r.title} className="py-6">
                  <dt className="text-xl font-semibold">{r.title}</dt>
                  <dd className="mt-2 text-lg text-pretty text-soft">{r.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section>
          <div className="wrap pb-10 md:pb-14">
            <h2>One colour, one meaning</h2>
            <p className="mt-4 max-w-xl text-lg text-pretty">The colours never change from the first lesson to the last, so you see the pattern before you read the rule.</p>
          </div>
          <ul className="grid sm:grid-cols-2">
            {colours.map((c, i) => (
              <li key={c.tone} data-tone={c.tone} className={`bg-(--tint) py-10 md:py-16 ${i % 2 ? "half-right" : "half-left"}`}>
                <p lang="fr" className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-tight font-semibold tracking-tight whitespace-nowrap">{c.before}<span className="mark">{c.mark}</span>{c.after}</p>
                <p className="mt-2 text-lg text-(--word)">{c.name}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-20 md:pt-32">
          <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-6 pb-10 md:pb-14">
            <h2>{lessons.length} lessons in {units.length} units</h2>
            <Link href={`/lesson/${lessons[0].id}`} className="btn text-lg">Read the first lesson</Link>
          </div>
          <ol>
            {units.map((u, i) => (
              <li key={u.title} data-unit={u.colour} className="bg-(--unit)">
                <Link href={`/lesson/${u.lessons[0].id}`} className="group wrap flex items-center gap-5 py-6 -outline-offset-4! sm:gap-8 md:py-8">
                  <KiteMark className="h-16 w-14" />
                  <span className="grid min-w-0 flex-1 items-center gap-x-8 gap-y-1 md:grid-cols-2">
                    <span className="text-2xl leading-tight font-semibold underline-offset-4 [font-stretch:112%] group-hover:underline md:text-3xl">{i + 1}. {u.title}</span>
                    <span className="text-lg leading-snug text-pretty">{u.summary}</span>
                  </span>
                  <Chevron />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <footer className="dusk bg-night">
        <div className="wrap py-8 text-soft">
          <p>
            The French voice is computer-made. It uses{" "}
            <a className="underline underline-offset-4" href="https://huggingface.co/hexgrad/Kokoro-82M">Kokoro</a>, based on the{" "}
            <a className="underline underline-offset-4" href="https://datashare.ed.ac.uk/handle/10283/2353">SIWIS recordings</a> (CC BY 4.0).
          </p>
          <Link href="/privacy" className="mt-2 inline-flex min-h-12 items-center underline underline-offset-4">Privacy</Link>
        </div>
      </footer>
    </>
  );
}
