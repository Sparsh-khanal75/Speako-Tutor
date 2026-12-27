import { useSyncExternalStore } from "react";
import { isAttempt, type Attempt } from "./grade";

/** Finished lessons not yet saved to an account, kept in this browser. */
// The app's old name. Changing it would lose progress people already have.
const KEY = "parcours.attempts";
const EMPTY: Attempt[] = [];
const listeners = new Set<() => void>();
let lastRaw: string | null = null;
let lastValue = EMPTY;

function read(): Attempt[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw !== lastRaw) {
    lastRaw = raw;
    try {
      const list: unknown = JSON.parse(raw ?? "[]");
      lastValue = Array.isArray(list) ? list.filter(isAttempt) : EMPTY;
    } catch {
      lastValue = EMPTY;
    }
  }
  return lastValue;
}

function write(list: Attempt[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(-50)));
  } catch {
    // Storage is full or blocked. The lesson still works, it just isn't remembered.
  }
  listeners.forEach((f) => f());
}

export const keepAttempt = (a: Attempt) => write([...read().filter((x) => x.id !== a.id), a]);
export const dropAttempt = (id: string) => write(read().filter((x) => x.id !== id));

export const useKeptAttempts = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f);
      addEventListener("storage", f);
      return () => {
        listeners.delete(f);
        removeEventListener("storage", f);
      };
    },
    read,
    () => EMPTY,
  );
