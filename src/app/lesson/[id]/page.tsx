import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getLesson, lessons } from "@/content/course";

export const generateStaticParams = () => lessons.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/lesson/[id]">): Promise<Metadata> {
  return { title: getLesson((await params).id)?.title ?? "Lesson not found" };
}

export default async function LessonPage({ params }: PageProps<"/lesson/[id]">) {
  const lesson = getLesson((await params).id);
  if (!lesson) notFound();
  return <LessonPlayer lesson={lesson} />;
}
