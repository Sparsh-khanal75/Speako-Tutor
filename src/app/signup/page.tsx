import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { AuthPage } from "@/components/auth-page";
import { googleIsOn } from "@/lib/google";

export const metadata: Metadata = { title: "Create an account" };

export default async function SignupPage() {
  return <AuthPage><AuthForm mode="signup" google={await googleIsOn()} /></AuthPage>;
}
