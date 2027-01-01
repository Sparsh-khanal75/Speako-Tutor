import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { AuthPage } from "@/components/auth-page";
import { googleIsOn } from "@/lib/google";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthPage>
      <Suspense>
        <CallbackNote searchParams={searchParams} />
      </Suspense>
      <AuthForm mode="login" google={await googleIsOn()} />
    </AuthPage>
  );
}

const notes: Record<string, string> = {
  email: "We couldn’t log you in from that link. Your email may already be confirmed, so try logging in below.",
  google: "Google login didn’t finish. Try again, or use your email.",
};

async function CallbackNote({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  const { from } = await searchParams;
  if (typeof from !== "string" || !Object.hasOwn(notes, from)) return null;
  return (
    <p role="status" className="mb-6 rounded-(--round) bg-panel px-4 py-3">
      {notes[from]}
    </p>
  );
}
