import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { saveAttempt, saveReviews } from "@/app/actions";
import { keptAttempts, keptReviews } from "@/lib/guest";

const BATCH = 200;

/** Sends what is kept in this browser to the account. False when something couldn't be sent. */
async function send(): Promise<boolean> {
  for (const attempt of keptAttempts.all()) {
    const result = await saveAttempt(attempt).catch(() => "failed" as const);
    if (result !== "saved" && result !== "invalid") return false;
    keptAttempts.drop([attempt]);
  }
  while (keptReviews.all().length > 0) {
    const batch = keptReviews.all().slice(0, BATCH);
    const result = await saveReviews(batch).catch(() => "failed" as const);
    if (result !== "saved" && result !== "invalid") return false;
    keptReviews.drop(batch);
  }
  return true;
}

/** Moves lessons and reviews done as a guest, or offline, into the account at the first chance. Quiet leaves the page as it is afterwards. */
export function useSync(signedIn: boolean | null, quiet = false) {
  const router = useRouter();
  const attempts = keptAttempts.use();
  const reviews = keptReviews.use();
  const busy = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!signedIn || busy.current || attempts.length + reviews.length === 0) return;
    busy.current = true;
    send().then((ok) => {
      busy.current = false;
      setFailed(!ok);
      if (ok && !quiet) router.refresh();
    });
  }, [signedIn, quiet, attempts, reviews, router]);

  return { attempts, reviews, failed };
}
