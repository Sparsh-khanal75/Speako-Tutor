import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Speako keeps about you, why, and how to have it deleted.",
};

const issues = "https://github.com/Sparsh-khanal75/Speako-Tutor/issues";
const link = "underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main" className="wrap max-w-[36rem]! flex-1 py-12 md:py-16">
        <h1 className="text-4xl!">Privacy</h1>
        <p className="mt-4 text-lg text-pretty">
          Speako is a student project that teaches French. It keeps only what it needs to log you in and remember your
          progress. It has no adverts or tracking, and your data is never sold.
        </p>
        <p className="mt-2 text-soft">Last changed on 29 December 2026.</p>

        <div className="mt-10 space-y-10 [&_h2]:text-2xl! [&_li]:mt-2 [&_li]:text-pretty [&_p]:mt-3 [&_p]:text-pretty [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          <section>
            <h2>Without an account</h2>
            <p>
              Your finished lessons, answers, card reviews and voice settings stay in your browser. Clearing this site’s data in your
              browser deletes them. If you log in later, your lessons, answers and reviews move to your account.
            </p>
          </section>
          <section>
            <h2>With an account</h2>
            <p>Speako stores:</p>
            <ul>
              <li>your name and email address</li>
              <li>your password, if you chose one, in a scrambled form that nobody can read</li>
              <li>the lessons you finish, when you finish them, and your answers to the exercises</li>
              <li>the cards you review, the day, and whether you knew them</li>
              <li>your IP address and browser type when you log in, to keep accounts safe</li>
            </ul>
            <p>This is used to log you in, show your progress, and send emails about your account, such as the link that confirms your address.</p>
          </section>
          <section>
            <h2>If you continue with Google</h2>
            <p>
              Google sends Speako your name, email address, Google account number and a link to your profile picture.
              They are used only to create your account and log you in. Speako can’t see your Google password, Gmail,
              contacts or files.
            </p>
            <p>
              You can remove Speako’s access at any time in{" "}
              <a className={link} href="https://myaccount.google.com/connections">your Google account</a>.
            </p>
          </section>
          <section>
            <h2>Cookies</h2>
            <p>Speako uses cookies only to keep you logged in.</p>
          </section>
          <section>
            <h2>Who else handles your data</h2>
            <ul>
              <li><a className={link} href="https://supabase.com/privacy">Supabase</a> stores accounts and progress, in Mumbai, India.</li>
              <li><a className={link} href="https://vercel.com/legal/privacy-policy">Vercel</a> runs the website, and records visits in technical logs that include IP addresses.</li>
              <li><a className={link} href="https://policies.google.com/privacy">Google</a> logs you in, only if you choose it.</li>
            </ul>
            <p>Your data isn’t shared with anyone else, unless the law requires it.</p>
          </section>
          <section>
            <h2>See, correct or delete your data</h2>
            <p>
              Your data is kept until you ask for it to be deleted. To ask for that, or for a copy or a correction,{" "}
              <a className={link} href={issues}>open an issue on GitHub</a>. Issues are public, so don’t write your
              email address or other personal details there. You’ll get a reply about how to confirm the account is yours.
            </p>
          </section>
          <section>
            <h2>Changes</h2>
            <p>If what Speako keeps changes, this page and its date change too.</p>
          </section>
        </div>
        <Link href="/" className="btn mt-12">Go to the home page</Link>
      </main>
    </>
  );
}
