import "server-only";
import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { supabaseConfig } from "./config";

export async function createClient() {
  if (!supabaseConfig) return null;
  const store = await cookies();
  // Supabase reads the clock to check the session, so keep it out of prerendering.
  await io();
  return createServerClient(supabaseConfig.url, supabaseConfig.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Pages can't set cookies while rendering. src/proxy.ts refreshes them instead.
        }
      },
    },
  });
}
