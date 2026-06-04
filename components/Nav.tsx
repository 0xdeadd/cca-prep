"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/learn", label: "Learn" },
  { href: "/exam", label: "Mock Exam" },
  { href: "/practice", label: "Practice" },
  { href: "/review", label: "History" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-ink-100 bg-[#f6f5f1]/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-clay-500 text-sm font-bold text-white">
            C
          </span>
          <span className="text-sm font-bold tracking-tight text-ink-900">
            CCA Prep
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors sm:px-3 ${
                  active
                    ? "bg-clay-500 text-white"
                    : "text-ink-600 hover:bg-ink-100 hover:text-ink-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/settings"
            aria-label="Settings"
            title="AI tutor settings"
            className={`ml-1 flex h-8 w-8 items-center justify-center rounded-lg text-base transition-colors ${
              pathname.startsWith("/settings")
                ? "bg-clay-500 text-white"
                : "text-ink-500 hover:bg-ink-100 hover:text-ink-900"
            }`}
          >
            ⚙
          </Link>
        </nav>
      </div>
    </header>
  );
}
