import type { Metadata } from "next";
import { Suspense } from "react";
import { Cards } from "@/components/cards";
import { Header } from "@/components/header";
import { NO_CARDS } from "@/lib/cards";
import { NO_PROGRESS } from "@/lib/progress";
import { getCards, getProgress, getUser } from "@/lib/user";

export const metadata: Metadata = {
  title: "Cards",
  description: "Flashcards made from the lessons you read and the questions you miss. Each one comes back just before you would forget it.",
};

export default function CardsPage() {
  return (
    <>
      <Header over />
      <Suspense fallback={<Cards progress={NO_PROGRESS} log={NO_CARDS} signedIn={null} />}>
        <Mine />
      </Suspense>
    </>
  );
}

async function Mine() {
  const [user, progress, log] = await Promise.all([getUser(), getProgress(), getCards()]);
  return <Cards key={user?.id ?? "guest"} progress={progress} log={log} signedIn={Boolean(user)} />;
}
