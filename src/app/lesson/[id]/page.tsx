import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { BlockView, ColourKey } from "@/components/blocks";
import { Contents, LessonBar } from "@/components/contents";
import { FinishReading } from "@/components/finish-reading";
import { Sentence, StoryView, VoiceControls, VoiceStatus, Words } from "@/components/french";
import { Header } from "@/components/header";
import { KiteMark } from "@/components/kites";
import { getLesson, lessons, units } from "@/content/course";
import { inShort } from "@/content/in-short";
import { storySounds, withSounds } from "@/content/sounds";
import { wordsIn } from "@/lib/cards";
import { stories } from "@/content/stories";

const signs = [
  ["ⁿ", "through your nose, not as an n"],
  ["zh", "the s in “measure”"],
  ["ü", "“ee” with round lips"],
  ["eu", "“ay” with round lips"],
];

export const generateStaticParams = () => lessons.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/lesson/[id]">): Promise<Metadata> {
  const lesson = getLesson((await params).id);
  return lesson ? { title: lesson.title, description: lesson.summary } : { title: "Lesson not found" };
}

export default async function LessonPage({ params }: PageProps<"/lesson/[id]">) {
  const lesson = getLesson((await params).id);
  if (!lesson) notFound();
  const unit = units.findIndex((u) => u.lessons.includes(lesson));
  const place = units[unit].lessons.indexOf(lesson);
  const next = lessons[lessons.indexOf(lesson) + 1];
  const story = stories[lesson.id];

  const notes = lesson.notes.map(withSounds);
  const { points, answers } = inShort[lesson.id];
  const parts = [
    { id: "short", title: "In short" },
    ...notes.map((n, i) => ({ id: `part-${i + 1}`, title: n.title })),
    { id: "read", title: `Read: ${story.title}` },
    { id: "answers", title: "Quick answers" },
  ];

  return (
    <div data-unit={units[unit].colour} className="flex flex-1 flex-col">
      <div aria-hidden className="reading-line" />
      <Header over />
      <main id="main" className="lesson flex-1 pb-24">
        <div data-unit={units[unit].colour} className="dusk overflow-hidden bg-night">
          <div className="wrap grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-8 gap-y-5 pt-24 pb-10 sm:pt-32 sm:pb-14">
            <div className="max-sm:col-span-full">
              <p className="text-soft">Unit {unit + 1}, lesson {place + 1} of {units[unit].lessons.length}</p>
              <h1 className="mt-3">{lesson.title}</h1>
            </div>
            <p className="col-start-1 max-w-xl text-xl leading-snug text-pretty max-sm:self-center sm:text-2xl sm:leading-snug">{lesson.summary}</p>
            <ViewTransition name={`kite-${lesson.id}`} share="fly" default="none">
              <span className="col-start-2 sm:row-span-2 sm:row-start-1"><KiteMark className="h-24 w-21 rotate-6 sm:h-44 sm:w-38" /></span>
            </ViewTransition>
          </div>
        </div>
        <div className="wrap grid gap-x-16 lg:grid-cols-[15rem_minmax(0,44rem)]">
          <LessonBar parts={parts} />
          <aside className="sticky top-8 mt-12 hidden max-h-[calc(100dvh-4rem)] flex-col gap-6 self-start lg:flex">
            <VoiceControls />
            <Contents parts={parts} />
            <ColourKey />
          </aside>
          <article className="min-w-0">
            <section id="short" className="mt-8 rounded-(--round-lg) bg-(--unit) p-5 sm:p-8 lg:mt-12">
              <h2>In short</h2>
              <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {points.map((p) => (
                  <li key={p} className="flex gap-3 text-lg leading-snug">
                    <svg aria-hidden viewBox="0 0 12 14" className="mt-1.5 h-3.5 w-3 shrink-0" fill="var(--deep)"><path d="m6 0 6 6-6 8-6-8Z" /></svg>
                    <span className="min-w-0 text-pretty"><Sentence>{p}</Sentence></span>
                  </li>
                ))}
              </ul>
            </section>
            <div className="mt-10">
              <p className="prose">Touch any <span className="french">underlined French</span> or any line with a speaker to hear it. The colours always mean the same thing.</p>
              <div className="mt-4 lg:hidden"><ColourKey /></div>
              <p className="prose mt-6">The grey line under the French shows how to say it. Four signs are special:</p>
              <dl className="mt-3 grid gap-x-8 gap-y-2 text-soft sm:grid-cols-2">
                {signs.map(([sign, how]) => (
                  <div key={sign} className="flex items-baseline gap-3">
                    <dt className="w-6 shrink-0 text-xl leading-none font-semibold text-ink">{sign}</dt>
                    <dd>{how}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {notes.map((note, i) => (
              <section key={note.title} id={parts[i + 1].id} className="mt-20">
                <h2>{note.title}</h2>
                {note.body.map((p) => (
                  <p key={p} className="prose mt-4"><Sentence>{p}</Sentence></p>
                ))}
                {note.blocks?.map((b, j) => <BlockView key={j} block={b} />)}
                {note.words && <Words words={note.words} />}
              </section>
            ))}
            <section id="read" className="mt-20">
              <h2>Read: {story.title}</h2>
              <StoryView story={storySounds(story)} />
            </section>
            <section id="answers" className="mt-20">
              <h2>Quick answers</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {answers.map(([question, answer]) => (
                  <div key={question} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[15rem_minmax(0,1fr)]">
                    <dt className="text-xl leading-snug font-semibold text-pretty">{question}</dt>
                    <dd className="text-lg text-pretty"><Sentence>{answer}</Sentence></dd>
                  </div>
                ))}
              </dl>
            </section>
            <FinishReading lessonId={lesson.id} questions={lesson.exercises.length} words={wordsIn(lesson.id)} next={next && { id: next.id, title: next.title }} />
            <p className="mt-6"><Link href="/learn" className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">Back to all lessons</Link></p>
          </article>
        </div>
        <VoiceStatus />
      </main>
    </div>
  );
}
