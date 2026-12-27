import Link from "next/link";
import { Header } from "@/components/header";
import { Kites } from "@/components/kites";

const reasons = [
  {
    title: "Your English does half the work",
    body: "Nation, important and possible are the same words in French. You start with a vocabulary you never had to learn.",
  },
  {
    title: "Your Nepali does the other half",
    body: "You already choose between तिमी and तपाईं, so tu and vous make sense from the first lesson.",
  },
  {
    title: "The TEF is the destination",
    body: "Lessons come first. Practice for the exam’s reading, writing and speaking tasks is planned next.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="overflow-hidden bg-sky">
          <div className="wrap grid items-end gap-x-8 md:grid-cols-2">
            <div className="py-8 md:self-center md:py-16">
              <h1 className="text-4xl sm:text-5xl">French for people who already speak Nepali and English</h1>
              <p className="mt-4 max-w-md text-lg">
                Start from zero and work towards the TEF, with explanations that use what you know.
              </p>
              <Link href="/lesson/say-hello" className="btn mt-6 text-lg">
                Try the first lesson
              </Link>
              <p className="mt-3">No account needed.</p>
            </div>
            <Kites />
          </div>
        </section>
        <section className="wrap grid gap-x-10 gap-y-8 py-12 md:grid-cols-3 md:py-16">
          {reasons.map((r) => (
            <div key={r.title}>
              <h2 className="text-2xl">{r.title}</h2>
              <p className="mt-2 text-soft">{r.body}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
