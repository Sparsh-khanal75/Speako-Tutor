import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Where the link in the confirmation email lands. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const supabase = await createClient();
  const failed = !code || !supabase || (await supabase.auth.exchangeCodeForSession(code)).error;
  // A link opened in another browser still confirms the email, so logging in works.
  return NextResponse.redirect(new URL(failed ? "/login?from=email" : "/learn", request.url));
}
