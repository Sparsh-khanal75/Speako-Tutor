import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

// One family for French, English and Nepali. Its width axis sets French apart: French is always wide.
// Anek leaves its spare room below the letters, so its ascent and descent are reset to centre capitals on their line.
const anek = localFont({
  src: "./fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "400 600",
  declarations: [
    { prop: "ascent-override", value: "99%" },
    { prop: "descent-override", value: "37%" },
    { prop: "line-gap-override", value: "0%" },
    { prop: "font-stretch", value: "100% 118%" },
  ],
});
// Fetched only by pages that show Nepali.
const nepali = localFont({
  src: "./fonts/anek-devanagari.woff2",
  variable: "--font-nepali",
  weight: "400 600",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "ascent-override", value: "99%" },
    { prop: "descent-override", value: "37%" },
    { prop: "line-gap-override", value: "0%" },
    { prop: "unicode-range", value: "U+0900-097F, U+200C-200D" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site),
  applicationName: "Speako",
  title: { default: "Speako: French for Nepali speakers", template: "%s | Speako" },
  description: "Read short French lessons in English and Nepali, and touch any line to hear it. From zero towards the TEF.",
  openGraph: { siteName: "Speako", type: "website" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#9bd0f5" },
    { media: "(prefers-color-scheme: dark)", color: "#1c3a68" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anek.variable} ${nepali.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
