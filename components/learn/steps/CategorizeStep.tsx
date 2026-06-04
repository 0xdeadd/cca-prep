"use client";

import { useState } from "react";
import type { CategorizeStep as CategorizeStepT } from "@/lib/course/types";
import { gradeCategorize } from "@/lib/course/grade";
import { seededShuffle } from "@/lib/course/shuffle";
import { renderInline } from "../inline";
import { FeedbackPanel } from "../FeedbackPanel";
import { CheckControls } from "./CheckControls";

export function CategorizeStep({
  step,
  onChecked,
}: {
  step: CategorizeStepT;
  onChecked: (correct: boolean) => void;
}) {
  const [assignments, setAssignments] = useState<(string | null)[]>(() =>
    step.pairs.map(() => null),
  );
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const displayOrder = seededShuffle(
    step.pairs.map((_, i) => i),
    step.id,
  );

  function assign(pairIndex: number, category: string) {
    if (checked) return;
    setAssignments((prev) => {
      const next = [...prev];
      next[pairIndex] = category || null;
      return next;
    });
  }

  function onCheck() {
    const ok = gradeCategorize(step, assignments);
    setCorrect(ok);
    setChecked(true);
    onChecked(ok);
  }

  const allAssigned = assignments.every((a) => a !== null);

  return (
    <div>
      <p className="text-lg font-semibold leading-snug text-ink-900">
        {renderInline(step.prompt)}
      </p>

      <ul className="mt-4 space-y-2">
        {displayOrder.map((oi) => {
          const pair = step.pairs[oi];
          const value = assignments[oi];
          const isRight = checked && value === pair.category;
          const isWrong = checked && value !== pair.category;
          return (
            <li
              key={oi}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                isRight
                  ? "border-green-400 bg-green-50"
                  : isWrong
                    ? "border-red-400 bg-red-50"
                    : "border-ink-200 bg-white"
              }`}
            >
              <span className="min-w-0 flex-1 text-ink-800">{pair.text}</span>
              <span className="flex items-center gap-2">
                <select
                  value={value ?? ""}
                  disabled={checked}
                  onChange={(e) => assign(oi, e.target.value)}
                  aria-label={`Category for: ${pair.text}`}
                  className="rounded-lg border border-ink-200 bg-white px-2.5 py-1.5 text-sm font-medium text-ink-800 disabled:opacity-70"
                >
                  <option value="" disabled>
                    Choose…
                  </option>
                  {step.categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {isWrong && (
                  <span className="text-xs font-semibold text-green-700">
                    → {pair.category}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      {checked && <FeedbackPanel correct={correct} explanation={step.explanation} />}
      <CheckControls
        checked={checked}
        correct={correct}
        canCheck={allAssigned}
        onCheck={onCheck}
        onRetry={() => setChecked(false)}
      />
    </div>
  );
}
