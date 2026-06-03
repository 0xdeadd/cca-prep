"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Attempt } from "@/lib/types";
import { clearAttempts, loadAttempts } from "@/lib/storage";
import { ASSUMED_PASS_SCALED } from "@/lib/domains";
import { formatTime } from "@/lib/scoring";
import { Results } from "@/components/Results";

function dateLabel(ms: number): string {
  try {
    return new Date(ms).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function ReviewPage() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [mounted, setMounted] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setAttempts(loadAttempts());
    setMounted(true);
  }, []);

  function handleClear() {
    clearAttempts();
    setAttempts([]);
    setOpenId(null);
  }

  const open = attempts.find((a) => a.id === openId);

  if (open) {
    return (
      <div className="space-y-5">
        <button
          onClick={() => setOpenId(null)}
          className="text-sm font-semibold text-clay-600 hover:underline"
        >
          ← Back to history
        </button>
        <div>
          <h1 className="text-2xl font-bold text-ink-900">
            {open.mode === "exam" ? "Mock exam" : "Practice"} ·{" "}
            {dateLabel(open.finishedAt)}
          </h1>
        </div>
        <Results
          items={open.items}
          durationSec={open.durationSec}
          mode={open.mode}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-ink-900">History</h1>
        {mounted && attempts.length > 0 && (
          <button
            onClick={handleClear}
            className="text-sm font-medium text-ink-400 hover:text-red-600"
          >
            Clear history
          </button>
        )}
      </div>

      {!mounted ? null : attempts.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-ink-500">No attempts yet.</p>
          <div className="mt-4 flex justify-center gap-3">
            <Link href="/exam" className="btn-primary">
              Take a mock exam
            </Link>
            <Link href="/practice" className="btn-ghost">
              Practice a domain
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {attempts.map((a) => {
            const pct =
              a.rawTotal === 0
                ? 0
                : Math.round((a.rawCorrect / a.rawTotal) * 100);
            return (
              <button
                key={a.id}
                onClick={() => setOpenId(a.id)}
                className="card flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:border-ink-200 hover:bg-ink-50"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center rounded-xl text-sm font-bold ${
                      a.mode === "exam" && a.scaledScore >= ASSUMED_PASS_SCALED
                        ? "bg-green-100 text-green-700"
                        : a.mode === "exam"
                          ? "bg-clay-100 text-clay-700"
                          : "bg-ink-100 text-ink-600"
                    }`}
                  >
                    {a.scaledScore}
                  </div>
                  <div>
                    <p className="font-semibold text-ink-900">
                      {a.mode === "exam" ? "Mock exam" : "Practice"}
                      <span className="ml-2 text-sm font-normal text-ink-400">
                        {a.rawCorrect}/{a.rawTotal} · {pct}%
                      </span>
                    </p>
                    <p className="text-sm text-ink-500">
                      {dateLabel(a.finishedAt)} · {formatTime(a.durationSec)}{" "}
                      elapsed
                    </p>
                  </div>
                </div>
                <span className="text-ink-300">View →</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
