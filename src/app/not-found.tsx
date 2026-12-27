import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap max-w-2xl! py-16">
      <h1>This page doesn’t exist</h1>
      <p className="mt-4">The lesson may have moved, or the link may be wrong.</p>
      <Link href="/learn" className="btn mt-6">See all lessons</Link>
    </main>
  );
}
