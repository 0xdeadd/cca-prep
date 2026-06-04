"use client";

import { useState } from "react";
import type { AttemptItem, DomainId } from "@/lib/types";
import { buildPractice } from "@/lib/exam";
import { grade } from "@/lib/scoring";

/**
 * End-of-lesson knowledge check drawn from the live 155-question bank for the
 * lesson's domain. Instant feedback per question; reports a scaled score
 * (0..1000) on finish so the lesson can record mastery.
 */
export function LessonCheck({
  domain,
  count,
  onDone,
}: {
  domain: DomainId;
  count: number;
  onDone: (scaledScore: number) => void;
}) {
  const [items] = useState<AttemptItem[]>(() => buildPractice([domain], count));
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    items.map(() => null),
  );
  const [current, setCurrent] = useState(0);

  const item = items[current];
  const selected = answers[current];
  const revealed = selected !== null;
  const isLast = current === items.length - 1;

  function choose(i: number) {
    if (answers[current] !== null) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = i;
      return next;
    });
  }

  function finish() {
    const graded = items.map((it, i) => ({ ...it, selectedIndex: answers[i] }));
    onDone(grade(graded).scaledScore);
  }

  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
          Knowledge check
        </p>
        <p className="mt-1 text-sm text-ink-500">
          {answeredCount} of {items.length} answered · drawn from the question bank
        </p>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-clay-500 transition-all"
          style={{ width: `${((current + 1) / items.length) * 100}%` }}
        />
      </div>

      <div className="card p-6">
        <p className="text-base font-semibold leading-snug text-ink-900">
          {item.prompt}
        </p>
        <div className="mt-4 space-y-2.5" role="radiogroup">
          {item.options.map((opt, i) => {
            const isSelected = selected === i;
            const showCorrect = revealed && i === item.correctIndex;
            const showWrong = revealed && isSelected && i !== item.correctIndex;
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={revealed}
                role="radio"
                aria-checked={isSelected}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  showCorrect
                    ? "border-green-400 bg-green-50"
                    : showWrong
                      ? "border-red-400 bg-red-50"
                      : isSelected
                        ? "border-clay-400 bg-clay-50"
                        : "border-ink-200 bg-white hover:border-ink-300 hover:bg-ink-50"
                } ${revealed ? "cursor-default" : "cursor-pointer"}`}
              >
                <span
                  className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    showCorrect
                      ? "border-green-500 bg-green-500 text-white"
                      : showWrong
                        ? "border-red-500 bg-red-500 text-white"
                        : isSelected
                          ? "border-clay-500 bg-clay-500 text-white"
                          : "border-ink-300 text-ink-500"
                  }`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="pt-0.5 text-ink-800">{opt}</span>
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="mt-4 rounded-xl bg-ink-50 px-4 py-3 text-sm leading-relaxed text-ink-700">
            <span
              className={`font-semibold ${
                selected === item.correctIndex ? "text-green-700" : "text-red-700"
              }`}
            >
              {selected === item.correctIndex ? "Correct. " : "Not quite. "}
            </span>
            {item.explanation}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        {isLast ? (
          <button
            onClick={finish}
            disabled={!revealed}
            className="btn-primary"
          >
            Finish lesson
          </button>
        ) : (
          <button
            onClick={() => setCurrent((c) => c + 1)}
            disabled={!revealed}
            className="btn-primary"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
