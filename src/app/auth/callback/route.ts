import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Where Google and the link in the confirmation email send people back to. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  // An old email link comes back as "otp_expired". Any other error means Google login was cancelled or refused.
  // The "#" clears the error details that Supabase adds after its own.
  if (params.has("error") && params.get("error_code") !== "otp_expired") {
    return NextResponse.redirect(new URL("/login?from=google#", request.url));
  }
  const code = params.get("code");
  const supabase = await createClient();
  const failed = !code || !supabase || (await supabase.auth.exchangeCodeForSession(code)).error;
  // A link opened in another browser still confirms the email, so logging in works.
  return NextResponse.redirect(new URL(failed ? "/login?from=email#" : "/learn", request.url));
}
