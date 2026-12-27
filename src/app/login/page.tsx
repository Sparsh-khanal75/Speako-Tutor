import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { Header } from "@/components/header";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <Header />
      <main className="wrap max-w-md! flex-1 py-10">
        <Suspense>
          <EmailLinkNote searchParams={searchParams} />
        </Suspense>
        <AuthForm mode="login" />
      </main>
    </>
  );
}

async function EmailLinkNote({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  if ((await searchParams).from !== "email") return null;
  return (
    <p role="status" className="mb-6 rounded-[10px] bg-panel px-4 py-3">
      We couldn’t log you in from that link. Your email may already be confirmed, so try logging in below.
    </p>
  );
}
