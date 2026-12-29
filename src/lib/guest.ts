import { useSyncExternalStore } from "react";
import { isReview, type Review } from "./cards";
import { isAttempt, type Attempt } from "./grade";

/** A list kept in this browser until it is saved to an account. */
function browserList<T>(key: string, isItem: (x: unknown) => x is T, idOf: (item: T) => string, most: number) {
  const EMPTY: T[] = [];
  const listeners = new Set<() => void>();
  let lastRaw: string | null = null;
  let lastValue = EMPTY;

  function all(): T[] {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(key);
    } catch {}
    if (raw !== lastRaw) {
      lastRaw = raw;
      try {
        const list: unknown = JSON.parse(raw ?? "[]");
        lastValue = Array.isArray(list) ? list.filter(isItem) : EMPTY;
      } catch {
        lastValue = EMPTY;
      }
    }
    return lastValue;
  }

  function write(list: T[]) {
    try {
      localStorage.setItem(key, JSON.stringify(list.slice(-most)));
    } catch {
      // Storage is full or blocked. The page still works, it just isn't remembered.
    }
    listeners.forEach((f) => f());
  }

  function subscribe(f: () => void) {
    listeners.add(f);
    addEventListener("storage", f);
    return () => {
      listeners.delete(f);
      removeEventListener("storage", f);
    };
  }

  return {
    all,
    /** Adds an item unless it is there already. */
    keep: (item: T) => {
      if (!all().some((x) => idOf(x) === idOf(item))) write([...all(), item]);
    },
    drop: (items: T[]) => {
      const gone = new Set(items.map(idOf));
      write(all().filter((x) => !gone.has(idOf(x))));
    },
    use: () => useSyncExternalStore(subscribe, all, () => EMPTY),
  };
}

/** Finished lessons. The key is the app's old name. Changing it would lose progress people already have. */
export const keptAttempts = browserList<Attempt>("parcours.attempts", isAttempt, (a) => a.id, 200);
export const keptReviews = browserList<Review>("speako.reviews", isReview, (r) => `${r.card} ${r.day}`, 10000);
