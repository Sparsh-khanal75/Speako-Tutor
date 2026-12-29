import Link from "next/link";
import { StoryView, VoiceControls, VoiceStatus } from "@/components/french";
import { Header } from "@/components/header";
import { Chevron, KiteMark, Kites } from "@/components/kites";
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
      <Header />
      <main id="main" className="flex-1">
        <section className="overflow-hidden bg-sky">
          <div className="wrap grid items-end gap-x-8 md:grid-cols-[1fr_1.1fr]">
            <div className="py-10 md:self-center md:py-20">
              <h1>Read French, touch it, hear it</h1>
              <p className="mt-5 max-w-md text-xl leading-snug text-pretty">
                Short lessons for people who speak Nepali and English, from zero towards the TEF.
              </p>
              <Link href={`/lesson/${lessons[0].id}`} className="btn mt-8 text-lg">Read the first lesson</Link>
              <p className="mt-3">No account needed. Touch a kite to hear it.</p>
            </div>
            <Kites />
          </div>
        </section>

        <div className="wrap grid gap-x-16 gap-y-16 py-16 md:grid-cols-2 md:py-24">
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

        <section className="border-y border-hair bg-paper">
          <div className="wrap py-16 md:py-24">
            <h2>One colour, one meaning</h2>
            <p className="mt-3 max-w-xl text-lg text-pretty">The colours never change from the first lesson to the last, so you see the pattern before you read the rule.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {colours.map((c) => (
                <li key={c.tone} data-tone={c.tone} className="rounded-2xl bg-(--tint) p-6">
                  <p lang="fr" className="text-3xl leading-snug font-semibold whitespace-nowrap">{c.before}<span className="mark">{c.mark}</span>{c.after}</p>
                  <p className="mt-3 text-(--word)">{c.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap py-16 md:py-24">
          <h2>{lessons.length} lessons in {units.length} units</h2>
          <ol className="frame mt-8 divide-y divide-hair">
            {units.map((u, i) => (
              <li key={u.title} data-unit={u.colour}>
                <Link href={`/lesson/${u.lessons[0].id}`} className="row items-center">
                  <KiteMark className="h-12 w-10" />
                  <span className="grid min-w-0 flex-1 items-baseline gap-x-8 md:grid-cols-[1fr_1.4fr]">
                    <span className="text-xl leading-snug font-semibold">{i + 1}. {u.title}</span>
                    <span className="leading-snug text-soft">{u.summary}</span>
                  </span>
                  <Chevron />
                </Link>
              </li>
            ))}
          </ol>
          <Link href={`/lesson/${lessons[0].id}`} className="btn mt-8 text-lg">Read the first lesson</Link>
        </section>
      </main>
      <footer className="border-t border-hair">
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
