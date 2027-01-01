import Link from "next/link";
import { Header } from "@/components/header";
import { KiteMark } from "@/components/kites";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="dusk night flex flex-1 items-center overflow-hidden bg-night">
        <div className="wrap grid items-center gap-8 py-12 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h1>This page doesn’t exist</h1>
            <p className="mt-5 text-xl">The lesson may have moved, or the link may be wrong.</p>
            <Link href="/learn" className="btn mt-6">See all lessons</Link>
          </div>
          <KiteMark state="later" className="h-32 w-28 rotate-45 max-sm:row-start-1 sm:h-72 sm:w-60" />
        </div>
      </main>
    </>
  );
}
