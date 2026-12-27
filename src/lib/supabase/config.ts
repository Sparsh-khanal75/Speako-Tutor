const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Null when Supabase isn't set up. The app then runs in guest mode. */
export const supabaseConfig = url && key ? { url, key } : null;
