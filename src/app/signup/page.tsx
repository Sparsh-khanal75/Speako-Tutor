import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";
import { Header } from "@/components/header";

export const metadata: Metadata = { title: "Create an account" };

export default function SignupPage() {
  return (
    <>
      <Header />
      <main className="wrap max-w-md! flex-1 py-10">
        <AuthForm mode="signup" />
      </main>
    </>
  );
}
