"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type FormState } from "@/app/actions";
import { GoogleButton } from "./google-button";

const input = "mt-1 block min-h-12 w-full rounded-(--round) border border-line bg-paper px-4 text-base";

export function AuthForm({ mode, google }: { mode: "login" | "signup"; google: boolean }) {
  const isNew = mode === "signup";
  const [state, action, pending] = useActionState<FormState, FormData>(isNew ? signUp : signIn, {});

  if (state.sent) {
    return (
      <div role="status">
        <h1 className="text-5xl!">Check your email</h1>
        <p className="mt-4">
          We sent a link to <strong>{state.sent}</strong>. Open it in this browser to finish. If you
          already have an account, <Link href="/login" className="underline">log in</Link> instead.
        </p>
      </div>
    );
  }

  return (
    <>
      <h1 className={isNew ? "text-4xl! sm:text-[2.75rem]!" : "text-5xl! sm:text-6xl!"}>{isNew ? "Create your account" : "Log in"}</h1>
      {google && <GoogleButton />}
      <form action={action} className="mt-6 space-y-4">
        {isNew && (
          <label className="block font-semibold">
            Name
            <input name="name" required maxLength={60} autoComplete="name" defaultValue={state.name} className={input} />
          </label>
        )}
        <label className="block font-semibold">
          Email
          <input name="email" type="email" required autoComplete="email" defaultValue={state.email} className={input} />
        </label>
        <label className="block font-semibold">
          Password
          <input name="password" type="password" required minLength={isNew ? 8 : undefined}
            autoComplete={isNew ? "new-password" : "current-password"} className={input}
            aria-describedby={isNew ? "pw-hint" : undefined} />
        </label>
        {isNew && <p id="pw-hint" className="text-soft">At least 8 characters.</p>}
        {state.error && <p role="alert" className="rounded-(--round) bg-bad-bg px-4 py-3 text-bad">{state.error}</p>}
        <button className="btn w-full" disabled={pending}>
          {pending ? "One moment…" : isNew ? "Create account" : "Log in"}
        </button>
      </form>
      <p className="mt-6">
        {isNew ? "Already have an account? " : "New here? "}
        <Link href={isNew ? "/login" : "/signup"} className="font-semibold underline">
          {isNew ? "Log in" : "Create an account"}
        </Link>
      </p>
      <Link href="/privacy" className="mt-2 inline-flex min-h-12 items-center text-soft underline underline-offset-4">
        How Speako uses your data
      </Link>
    </>
  );
}
