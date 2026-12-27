import "server-only";
import { cacheLife } from "next/cache";
import { supabaseConfig } from "./supabase/config";

/** Whether Google login is switched on in Supabase. Checked again every minute, so turning it on needs no new deploy. */
export async function googleIsOn(): Promise<boolean> {
  "use cache";
  cacheLife("minutes");
  if (!supabaseConfig) return false;
  try {
    const response = await fetch(`${supabaseConfig.url}/auth/v1/settings`, {
      headers: { apikey: supabaseConfig.key },
      signal: AbortSignal.timeout(5000),
    });
    const settings = (await response.json()) as { external?: { google?: boolean } };
    return settings.external?.google === true;
  } catch {
    return false;
  }
}
