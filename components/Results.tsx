"use client";

import { useState } from "react";
import type { AttemptItem, Mode } from "@/lib/types";
import { DOMAIN_MAP, ASSUMED_PASS_SCALED } from "@/lib/domains";
import { grade, isCorrect, formatTime } from "@/lib/scoring";

function ScoreDial({ scaled, passed }: { scaled: number; passed: boolean }) {
  const pct = Math.min(100, Math.round((scaled / 1000) * 100));
  const ring = passed ? "#3f8f5b" : "#b85e42";
  return (
    <div
      className="relative flex h-36 w-36 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(${ring} ${pct * 3.6}deg, #e7e7e4 0deg)`,
      }}
    >
      <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
        <span className="text-3xl font-bold tabular-nums text-ink-900">
          {scaled}
        </span>
        <span className="text-xs font-medium text-ink-400">/ 1000</span>
      </div>
    </div>
  );
}

export function Results({
  items,
  durationSec,
  mode,
}: {
  items: AttemptItem[];
  durationSec: number;
  mode: Mode;
}) {
  const [filter, setFilter] = useState<"all" | "wrong">("all");
  const result = grade(items);

  const shown =
    filter === "wrong" ? items.filter((i) => !isCorrect(i)) : items;

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <ScoreDial scaled={result.scaledScore} passed={result.passed} />
            <div>
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
                  result.passed
                    ? "bg-green-100 text-green-800"
                    : "bg-clay-100 text-clay-800"
                }`}
              >
                {result.passed ? "Above assumed pass mark" : "Below assumed pass mark"}
              </div>
              <p className="mt-2 text-2xl font-bold text-ink-900">
                {result.rawCorrect} / {result.rawTotal} correct
              </p>
              <p className="text-sm text-ink-500">
                {Math.round(result.percent * 100)}% · {mode === "exam" ? "Mock exam" : "Practice"} ·{" "}
                {formatTime(durationSec)} elapsed
              </p>
              <p className="mt-1 text-xs text-ink-400">
                Assumed pass mark: {ASSUMED_PASS_SCALED}/1000 (Anthropic has not
                published the official threshold)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3 border-t border-ink-100 pt-5">
          <h3 className="text-sm font-semibold text-ink-700">
            Performance by domain
          </h3>
          {result.domainResults.map((dr) => {
            const d = DOMAIN_MAP[dr.domain];
            const pct = dr.total === 0 ? 0 : Math.round((dr.correct / dr.total) * 100);
            return (
              <div key={dr.domain}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-700">
                    {d.shortName}
                  </span>
                  <span className="tabular-nums text-ink-500">
                    {dr.correct}/{dr.total} · {pct}%
                  </span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink-100">
                  <div
                    className={`h-full rounded-full ${
                      pct >= 70 ? "bg-green-500" : pct >= 50 ? "bg-amber-500" : "bg-clay-500"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-ink-900">
          Review ({shown.length})
        </h3>
        <div className="flex gap-1 rounded-lg border border-ink-200 bg-white p-0.5">
          {(["all", "wrong"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                filter === f
                  ? "bg-ink-900 text-white"
                  : "text-ink-500 hover:text-ink-800"
              }`}
            >
              {f === "all" ? "All" : "Incorrect only"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {shown.map((item, idx) => (
          <ReviewItem key={item.questionId} item={item} index={idx} />
        ))}
        {shown.length === 0 && (
          <div className="card p-6 text-center text-sm text-ink-500">
            Nothing to show here. Perfect score on this filter.
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewItem({ item, index }: { item: AttemptItem; index: number }) {
  const correct = isCorrect(item);
  const d = DOMAIN_MAP[item.domain];
  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
            correct ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {correct ? "✓" : "✗"}
        </span>
        <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs font-medium text-ink-600">
          {d.shortName}
        </span>
        <span className="text-xs text-ink-400">#{index + 1}</span>
      </div>
      <p className="font-medium text-ink-900">{item.prompt}</p>
      <ul className="mt-3 space-y-2">
        {item.options.map((opt, i) => {
          const isAnswer = i === item.correctIndex;
          const isPicked = i === item.selectedIndex;
          return (
            <li
              key={i}
              className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-sm ${
                isAnswer
                  ? "border-green-300 bg-green-50 text-green-900"
                  : isPicked
                    ? "border-red-300 bg-red-50 text-red-900"
                    : "border-ink-100 text-ink-600"
              }`}
            >
              <span className="mt-0.5 font-semibold">
                {String.fromCharCode(65 + i)}.
              </span>
              <span>
                {opt}
                {isAnswer && (
                  <span className="ml-2 text-xs font-semibold text-green-700">
                    correct
                  </span>
                )}
                {isPicked && !isAnswer && (
                  <span className="ml-2 text-xs font-semibold text-red-700">
                    your answer
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 rounded-lg bg-ink-50 px-3 py-2.5 text-sm text-ink-700">
        <span className="font-semibold text-ink-900">Why: </span>
        {item.explanation}
      </div>
    </div>
  );
}
