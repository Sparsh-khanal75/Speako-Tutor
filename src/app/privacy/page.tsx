import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Night } from "@/components/night";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Speako keeps about you, why, and how to have it deleted.",
};

const issues = "https://github.com/Sparsh-khanal75/Speako-Tutor/issues";
const row = "grid gap-x-16 gap-y-1 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&>div>:first-child]:mt-0! max-md:[&>div>:first-child]:mt-2!";
const link = "underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <>
      <Header over />
      <main id="main" className="flex-1">
        <Night>
          <h1>Privacy</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug text-pretty sm:text-2xl sm:leading-snug">
            Speako is a student project that teaches French. It keeps only what it needs to log you in and remember your
            progress. It has no adverts or tracking, and your data is never sold.
          </p>
          <p className="mt-4 text-soft">Last changed on 29 December 2026.</p>
        </Night>

        <div className="wrap divide-y divide-line [&_h2]:text-2xl! [&_h2]:leading-snug! [&_li]:mt-2 [&_li]:text-pretty [&_p]:mt-3 [&_p]:text-pretty [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          <section className={row}>
            <h2>Without an account</h2>
            <div>
              <p>
                Your finished lessons, answers, card reviews and voice settings stay in your browser. Clearing this site’s data in your
                browser deletes them. If you log in later, your lessons, answers and reviews move to your account.
              </p>
            </div>
          </section>
          <section className={row}>
            <h2>With an account</h2>
            <div>
              <p>Speako stores:</p>
              <ul>
                <li>your name and email address</li>
                <li>your password, if you chose one, in a scrambled form that nobody can read</li>
                <li>the lessons you finish, when you finish them, and your answers to the exercises</li>
                <li>the cards you review, the day, and whether you knew them</li>
                <li>your IP address and browser type when you log in, to keep accounts safe</li>
              </ul>
              <p>This is used to log you in, show your progress, and send emails about your account, such as the link that confirms your address.</p>
            </div>
          </section>
          <section className={row}>
            <h2>If you continue with Google</h2>
            <div>
              <p>
                Google sends Speako your name, email address, Google account number and a link to your profile picture.
                They are used only to create your account and log you in. Speako can’t see your Google password, Gmail,
                contacts or files.
              </p>
              <p>
                You can remove Speako’s access at any time in{" "}
                <a className={link} href="https://myaccount.google.com/connections">your Google account</a>.
              </p>
            </div>
          </section>
          <section className={row}>
            <h2>Cookies</h2>
            <div>
              <p>Speako uses cookies only to keep you logged in.</p>
            </div>
          </section>
          <section className={row}>
            <h2>Who else handles your data</h2>
            <div>
              <ul>
                <li><a className={link} href="https://supabase.com/privacy">Supabase</a> stores accounts and progress, in Mumbai, India.</li>
                <li><a className={link} href="https://vercel.com/legal/privacy-policy">Vercel</a> runs the website, and records visits in technical logs that include IP addresses.</li>
                <li><a className={link} href="https://policies.google.com/privacy">Google</a> logs you in, only if you choose it.</li>
              </ul>
              <p>Your data isn’t shared with anyone else, unless the law requires it.</p>
            </div>
          </section>
          <section className={row}>
            <h2>See, correct or delete your data</h2>
            <div>
              <p>
                Your data is kept until you ask for it to be deleted. To ask for that, or for a copy or a correction,{" "}
                <a className={link} href={issues}>open an issue on GitHub</a>. Issues are public, so don’t write your
                email address or other personal details there. You’ll get a reply about how to confirm the account is yours.
              </p>
            </div>
          </section>
          <section className={row}>
            <h2>Changes</h2>
            <div>
              <p>If what Speako keeps changes, this page and its date change too.</p>
            </div>
          </section>
        </div>
        <div className="wrap pt-4 pb-24"><Link href="/" className="btn">Go to the home page</Link></div>
      </main>
    </>
  );
}
