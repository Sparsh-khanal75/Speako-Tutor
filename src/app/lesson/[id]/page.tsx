import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { BlockView, ColourKey } from "@/components/blocks";
import { Contents } from "@/components/contents";
import { FinishReading } from "@/components/finish-reading";
import { Sentence, StoryView, VoiceControls, Words } from "@/components/french";
import { Header } from "@/components/header";
import { KiteMark } from "@/components/kites";
import { getLesson, lessons, units } from "@/content/course";
import { storySounds, withSounds } from "@/content/sounds";
import { stories } from "@/content/stories";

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
  const parts = [
    ...notes.map((n, i) => ({ id: `part-${i + 1}`, title: n.title })),
    { id: "read", title: `Read: ${story.title}` },
  ];

  return (
    <div data-unit={units[unit].colour} className="flex flex-1 flex-col">
      <div aria-hidden className="reading-line" />
      <Header />
      <main id="main" className="flex-1 pb-24">
        <div className="overflow-hidden bg-(--unit)">
          <div className="wrap flex items-center justify-between gap-8 py-10 sm:py-14">
            <div className="max-w-2xl">
              <p>Unit {unit + 1}, lesson {place + 1} of {units[unit].lessons.length}</p>
              <h1 className="mt-2">{lesson.title}</h1>
              <p className="mt-4 text-xl leading-snug text-pretty">{lesson.summary}</p>
            </div>
            <ViewTransition name={`kite-${lesson.id}`} share="fly" default="none">
              <span className="hidden shrink-0 sm:block"><KiteMark className="h-44 w-38 rotate-6" /></span>
            </ViewTransition>
          </div>
        </div>
        <div className="wrap grid gap-x-16 lg:grid-cols-[15rem_minmax(0,44rem)]">
          <aside className="z-10 self-start max-lg:sticky max-lg:top-0 max-lg:-mx-4 max-lg:border-b max-lg:border-hair max-lg:bg-canvas max-lg:px-4 max-lg:py-1 lg:sticky lg:top-8 lg:mt-12">
            <VoiceControls />
            <div className="mt-6 hidden lg:block">
              <Contents parts={parts} />
              <div className="mt-8"><ColourKey /></div>
            </div>
          </aside>
          <article className="min-w-0">
            <div className="mt-8 lg:mt-12">
              <p className="text-lg text-pretty">Touch any <span className="french">underlined French</span> or any line with a speaker to hear it. The colours always mean the same thing.</p>
              <p className="sound mt-3! text-base!">The grey line under the French shows how it sounds. Say ⁿ through your nose, not as an n. Zh is the s in “measure”. For ü, say “ee” with round lips, and for eu, say “ay” with round lips.</p>
              <div className="mt-4 lg:hidden"><ColourKey /></div>
              <details className="frame group mt-6 lg:hidden">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between px-5 font-semibold">
                  In this lesson: {parts.length} parts
                  <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-soft group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </summary>
                <ol className="divide-y divide-hair border-t border-hair">
                  {parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="flex min-h-12 items-center px-5 py-2 leading-snug">{p.title}</a></li>)}
                </ol>
              </details>
            </div>
            {notes.map((note, i) => (
              <section key={note.title} id={parts[i].id} className="mt-16">
                <h2>{note.title}</h2>
                {note.body.map((p) => (
                  <p key={p} className="mt-3 text-lg text-pretty"><Sentence>{p}</Sentence></p>
                ))}
                {note.blocks?.map((b, j) => <BlockView key={j} block={b} />)}
                {note.words && <Words words={note.words} />}
              </section>
            ))}
            <section id="read" className="mt-16">
              <h2>Read: {story.title}</h2>
              <StoryView story={storySounds(story)} />
            </section>
            <FinishReading lessonId={lesson.id} questions={lesson.exercises.length} next={next && { id: next.id, title: next.title }} />
            <p className="mt-6"><Link href="/learn" className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">Back to all lessons</Link></p>
          </article>
        </div>
      </main>
    </div>
  );
}
