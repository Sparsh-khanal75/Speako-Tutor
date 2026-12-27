import type { Metadata } from "next";
import { Suspense } from "react";
import { CourseMap } from "@/components/course-map";
import { Header } from "@/components/header";
import { units } from "@/content/course";
import { getBestResults, getUser } from "@/lib/user";

export const metadata: Metadata = { title: "Lessons" };

export default function LearnPage() {
  return (
    <>
      <Header />
      <main className="wrap max-w-3xl! flex-1 py-10">
        <Suspense fallback={<CourseMap units={units} best={{}} signedIn={null} />}>
          <Progress />
        </Suspense>
      </main>
    </>
  );
}

async function Progress() {
  const [user, best] = await Promise.all([getUser(), getBestResults()]);
  return <CourseMap units={units} best={best} signedIn={Boolean(user)} />;
}
