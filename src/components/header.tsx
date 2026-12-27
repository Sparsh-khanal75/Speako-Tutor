import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/app/actions";
import { getUser } from "@/lib/user";

export function Header() {
  return (
    <header className="bg-sky">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-2xl font-bold">
          Parcours
        </Link>
        <nav className="flex items-center gap-5 font-semibold">
          <Link href="/learn" className="py-3">Lessons</Link>
          <Suspense fallback={<span className="w-14" />}>
            <Account />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

async function Account() {
  const user = await getUser();
  if (!user) return <Link href="/login" className="py-3">Log in</Link>;
  return (
    <form action={signOut} className="flex items-center gap-5">
      <span className="hidden max-w-40 truncate font-normal sm:inline">{user.name}</span>
      <button className="py-3">Log out</button>
    </form>
  );
}
