import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getLesson, lessons, units } from "@/content/course";

export const generateStaticParams = () => lessons.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/lesson/[id]/practice">): Promise<Metadata> {
  const lesson = getLesson((await params).id);
  return { title: lesson ? `Practice: ${lesson.title}` : "Lesson not found", robots: { index: false } };
}

export default async function PracticePage({ params }: PageProps<"/lesson/[id]/practice">) {
  const lesson = getLesson((await params).id);
  if (!lesson) notFound();
  const unit = units.find((u) => u.lessons.includes(lesson));
  return <div data-unit={unit?.colour} className="flex flex-1 flex-col"><LessonPlayer lesson={lesson} unit={unit?.colour} /></div>;
}
