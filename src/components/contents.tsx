"use client";

import { useEffect, useState } from "react";

/** The parts of a lesson, with the one on screen marked. */
export function Contents({ parts }: { parts: { id: string; title: string }[] }) {
  const [here, setHere] = useState(parts[0].id);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: "-20% 0px -75%" },
    );
    parts.forEach(({ id }) => {
      const part = document.getElementById(id);
      if (part) seen.observe(part);
    });
    return () => seen.disconnect();
  }, [parts]);

  return (
    <nav aria-label="In this lesson">
      <ol className="border-l border-hair">
        {parts.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`} aria-current={here === p.id ? "true" : undefined}
              className="relative -ml-px flex min-h-11 items-center py-2 pl-4 leading-snug text-soft hover:text-ink aria-current:font-semibold aria-current:text-ink aria-current:before:absolute aria-current:before:inset-y-1 aria-current:before:left-0 aria-current:before:w-1 aria-current:before:rounded-full aria-current:before:bg-(--deep)">
              {p.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
