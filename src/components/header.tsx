import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/app/actions";
import { getUser } from "@/lib/user";
import { KiteMark } from "./kites";

const item = "flex min-h-12 items-center rounded-xl px-2 sm:px-3 hover:bg-panel";

/** `over` lets the page show through, for a page that opens with a picture. */
export function Header({ over = false }: { over?: boolean }) {
  return (
    <header className={over ? "absolute inset-x-0 top-0 z-10 dusk" : "border-b border-hair bg-paper"}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link href="/" data-unit="rose" className="flex min-h-12 items-center gap-2 text-2xl font-semibold [font-stretch:118%]">
          <KiteMark className="h-8 w-7" />
          <span className="max-[23rem]:sr-only">Speako</span>
        </Link>
        <nav className="-mr-2 flex items-center sm:-mr-3 font-semibold">
          <Link href="/learn" className={item}>Lessons</Link>
          <Link href="/cards" className={item}>Cards</Link>
          <Suspense fallback={<span className="w-20" />}>
            <Account />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

async function Account() {
  const user = await getUser();
  if (!user) return <Link href="/login" className={item}>Log in</Link>;
  return (
    <form action={signOut} className="flex items-center">
      <span className="hidden max-w-40 truncate px-3 font-normal text-soft sm:inline">{user.name}</span>
      <button className={item}>Log out</button>
    </form>
  );
}
