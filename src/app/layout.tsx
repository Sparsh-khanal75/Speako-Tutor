import type { Metadata } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import "./globals.css";

// Both families cover Latin and Devanagari, so French, English and Nepali match.
const display = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin", "latin-ext", "devanagari"],
  weight: ["600", "700"],
});
const body = Mukta({
  variable: "--font-mukta",
  subsets: ["latin", "latin-ext", "devanagari"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: { default: "Parcours: French for Nepali speakers", template: "%s | Parcours" },
  description: "Learn French through English and Nepali, on the way to the TEF.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
