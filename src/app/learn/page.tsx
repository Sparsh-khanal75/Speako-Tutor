import type { Metadata } from "next";
import { Suspense } from "react";
import { CourseMap } from "@/components/course-map";
import { Header } from "@/components/header";
import { NO_CARDS } from "@/lib/cards";
import { NO_PROGRESS } from "@/lib/progress";
import { getCards, getProgress, getUser } from "@/lib/user";

export const metadata: Metadata = { title: "Lessons" };

export default function LearnPage() {
  return (
    <>
      <Header over />
      <main id="main" className="flex-1">
        <Suspense fallback={<CourseMap saved={NO_PROGRESS} log={NO_CARDS} signedIn={null} />}>
          <Progress />
        </Suspense>
      </main>
    </>
  );
}

async function Progress() {
  const [user, saved, log] = await Promise.all([getUser(), getProgress(), getCards()]);
  return <CourseMap saved={saved} log={log} signedIn={Boolean(user)} />;
}
