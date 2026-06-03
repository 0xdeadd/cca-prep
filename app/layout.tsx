import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "CCA Prep: Claude Certified Architect practice exams",
  description:
    "Practice exams and drills for the Claude Certified Architect (CCA) - Foundations certification. Timed mock exams and per-domain practice across all five competency domains.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-clay-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main
          id="content"
          tabIndex={-1}
          className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6"
        >
          {children}
        </main>
        <footer className="mx-auto w-full max-w-5xl px-4 pb-10 pt-4 text-xs text-ink-400 sm:px-6">
          Unofficial study aid. Not affiliated with or endorsed by Anthropic.
          Questions are written for practice and the assumed pass mark is not
          the official threshold.
        </footer>
      </body>
    </html>
  );
}
