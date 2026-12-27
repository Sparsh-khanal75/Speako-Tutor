import "server-only";
import { cache } from "react";
import { createClient } from "./supabase/server";

/** The signed-in user, or null. Read once per request. */
export const getUser = cache(async () => {
  const supabase = await createClient();
  const { data } = (await supabase?.auth.getClaims()) ?? {};
  if (!supabase || !data) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", data.claims.sub)
    .maybeSingle();
  return { id: data.claims.sub, name: profile?.display_name || "Learner" };
});

export type Best = Record<string, { correct: number; total: number }>;

/** Best result for each lesson the user has finished. */
export async function getBestResults(): Promise<Best> {
  const supabase = await createClient();
  if (!supabase || !(await getUser())) return {};
  const { data, error } = await supabase
    .from("lesson_attempts")
    .select("lesson_id, correct, total")
    .order("correct", { ascending: true });
  if (error) throw new Error(`Could not load progress: ${error.message}`);
  return Object.fromEntries(
    data.map((r) => [r.lesson_id, { correct: r.correct, total: r.total }]),
  );
}
