"use server";

import { redirect } from "next/navigation";
import { getLesson } from "@/content/course";
import { getCard, isReview } from "@/lib/cards";
import { gradeLesson, isAttempt } from "@/lib/grade";
import { site } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; sent?: string; email?: string; name?: string };

const OFF = "Accounts aren’t set up on this copy of the app yet. Lessons still work as a guest.";

const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const name = text(form, "name");
  const email = text(form, "email");
  const password = String(form.get("password") ?? "");
  const keep = { name, email };

  const supabase = await createClient();
  if (!supabase) return { ...keep, error: OFF };
  if (!name || name.length > 60) return { ...keep, error: "Enter a name of up to 60 characters." };
  if (password.length < 8) return { ...keep, error: "Use a password of at least 8 characters." };

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: name }, emailRedirectTo: `${site}/auth/callback` },
  });
  if (error) return { ...keep, error: error.message };
  if (!data.session) return { sent: email };
  redirect("/learn");
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email");
  const supabase = await createClient();
  if (!supabase) return { email, error: OFF };
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: String(form.get("password") ?? ""),
  });
  if (error) {
    return {
      email,
      error:
        error.code === "invalid_credentials"
          ? "That email and password don’t match. Check both and try again."
          : error.code === "email_not_confirmed"
            ? "Open the link in your confirmation email first, then log in."
            : error.message,
    };
  }
  redirect("/learn");
}

/** Sends the learner to Google, which sends them back to /auth/callback. */
export async function signInWithGoogle(): Promise<FormState> {
  const supabase = await createClient();
  if (!supabase) return { error: OFF };
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    // On a shared computer, let people choose the account.
    options: { redirectTo: `${site}/auth/callback`, queryParams: { prompt: "select_account" } },
  });
  if (error) return { error: "Google login didn’t open. Try again, or use your email." };
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase?.auth.signOut({ scope: "local" });
  redirect("/");
}

/**
 * Marks and stores a finished lesson. The server does its own marking, so the
 * browser only sends answers. Safe to call twice with the same attempt.
 */
export async function saveAttempt(attempt: unknown): Promise<"saved" | "guest" | "invalid" | "failed"> {
  if (!isAttempt(attempt)) return "invalid";
  const lesson = getLesson(attempt.lessonId);
  const answers = lesson && gradeLesson(lesson, attempt.answers);
  if (!answers) return "invalid";

  const supabase = await createClient();
  const { data } = (await supabase?.auth.getClaims()) ?? {};
  if (!supabase || !data) return "guest";

  const { error } = await supabase.rpc("record_attempt", {
    p_id: attempt.id,
    p_lesson_id: lesson.id,
    p_answers: answers,
    p_day: attempt.day ?? null,
  });
  if (error) console.error("record_attempt failed:", error.message);
  return error ? "failed" : "saved";
}

/** Stores card reviews, up to 200 at a time. Safe to call twice with the same ones. */
export async function saveReviews(reviews: unknown): Promise<"saved" | "guest" | "invalid" | "failed"> {
  if (!Array.isArray(reviews) || reviews.length > 200 || !reviews.every(isReview)) return "invalid";

  const supabase = await createClient();
  const { data } = (await supabase?.auth.getClaims()) ?? {};
  if (!supabase || !data) return "guest";

  // Leaves out cards that are no longer in the lessons.
  const { error } = await supabase.rpc("record_reviews", { p_reviews: reviews.filter((r) => getCard(r.card)) });
  if (error) console.error("record_reviews failed:", error.message);
  return error ? "failed" : "saved";
}
