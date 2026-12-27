import type { Metadata } from "next";
import { Suspense } from "react";
import { CourseMap } from "@/components/course-map";
import { Header } from "@/components/header";
import { NO_PROGRESS } from "@/lib/progress";
import { getProgress, getUser } from "@/lib/user";

export const metadata: Metadata = { title: "Lessons" };

export default function LearnPage() {
  return (
    <>
      <Header />
      <main id="main" className="wrap flex-1 pt-10 pb-24 sm:pt-14">
        <Suspense fallback={<CourseMap saved={NO_PROGRESS} signedIn={null} />}>
          <Progress />
        </Suspense>
      </main>
    </>
  );
}

async function Progress() {
  const [user, saved] = await Promise.all([getUser(), getProgress()]);
  return <CourseMap saved={saved} signedIn={Boolean(user)} />;
}
