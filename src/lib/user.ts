import "server-only";
import { cache } from "react";
import { NO_CARDS, type CardLog } from "./cards";
import { NO_PROGRESS, type Progress } from "./progress";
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

/** XP, best results and active days. */
export async function getProgress(): Promise<Progress> {
  const supabase = await createClient();
  if (!supabase || !(await getUser())) return NO_PROGRESS;
  const { data, error } = await supabase.rpc("get_progress");
  if (error) throw new Error(`Could not load progress: ${error.message}`);
  return data as Progress;
}

/** Missed exercises and card reviews. */
export async function getCards(): Promise<CardLog> {
  const supabase = await createClient();
  if (!supabase || !(await getUser())) return NO_CARDS;
  const { data, error } = await supabase.rpc("get_cards");
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data as CardLog;
}
