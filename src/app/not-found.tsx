import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap max-w-md! py-16">
      <h1 className="text-4xl">This page doesn’t exist</h1>
      <p className="mt-4">The lesson may have moved, or the link may be wrong.</p>
      <Link href="/learn" className="btn mt-6">See all lessons</Link>
    </main>
  );
}
