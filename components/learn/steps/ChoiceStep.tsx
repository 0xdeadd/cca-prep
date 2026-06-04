"use client";

import { useState } from "react";
import type { McqStep, MultiStep } from "@/lib/course/types";
import { gradeMcq, gradeMulti } from "@/lib/course/grade";
import { renderInline } from "../inline";
import { FeedbackPanel } from "../FeedbackPanel";
import { CheckControls } from "./CheckControls";

export function ChoiceStep({
  step,
  onChecked,
}: {
  step: McqStep | MultiStep;
  onChecked: (correct: boolean) => void;
}) {
  const multi = step.kind === "multi";
  const [selected, setSelected] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const correctSet = multi ? (step as MultiStep).answers : [(step as McqStep).answer];

  function toggle(i: number) {
    if (checked) return;
    setSelected((prev) =>
      multi
        ? prev.includes(i)
          ? prev.filter((x) => x !== i)
          : [...prev, i]
        : [i],
    );
  }

  function onCheck() {
    const ok = multi
      ? gradeMulti(step as MultiStep, selected)
      : gradeMcq(step as McqStep, selected[0] ?? null);
    setCorrect(ok);
    setChecked(true);
    onChecked(ok);
  }

  return (
    <div>
      <p className="text-lg font-semibold leading-snug text-ink-900">
        {renderInline(step.prompt)}
      </p>
      {multi && (
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-400">
          Select all that apply
        </p>
      )}

      <div
        className="mt-4 space-y-2.5"
        role={multi ? "group" : "radiogroup"}
      >
        {step.options.map((opt, i) => {
          const isSelected = selected.includes(i);
          const isCorrectOpt = correctSet.includes(i);
          const showCorrect = checked && isCorrectOpt;
          const showWrong = checked && isSelected && !isCorrectOpt;
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              disabled={checked}
              role={multi ? "checkbox" : "radio"}
              aria-checked={isSelected}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                showCorrect
                  ? "border-green-400 bg-green-50"
                  : showWrong
                    ? "border-red-400 bg-red-50"
                    : isSelected
                      ? "border-clay-400 bg-clay-50"
                      : "border-ink-200 bg-white hover:border-ink-300 hover:bg-ink-50"
              } ${checked ? "cursor-default" : "cursor-pointer"}`}
            >
              <span
                className={`flex h-6 w-6 flex-shrink-0 items-center justify-center text-xs font-bold ${
                  multi ? "rounded-md" : "rounded-full"
                } border ${
                  showCorrect
                    ? "border-green-500 bg-green-500 text-white"
                    : showWrong
                      ? "border-red-500 bg-red-500 text-white"
                      : isSelected
                        ? "border-clay-500 bg-clay-500 text-white"
                        : "border-ink-300 text-ink-500"
                }`}
              >
                {multi
                  ? isSelected
                    ? "✓"
                    : ""
                  : String.fromCharCode(65 + i)}
              </span>
              <span className="pt-0.5 text-ink-800">
                {opt}
                {showCorrect && <span className="sr-only"> (correct)</span>}
                {showWrong && (
                  <span className="sr-only"> (your answer, incorrect)</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {checked && <FeedbackPanel correct={correct} explanation={step.explanation} />}
      <CheckControls
        checked={checked}
        correct={correct}
        canCheck={selected.length > 0}
        onCheck={onCheck}
        onRetry={() => setChecked(false)}
      />
    </div>
  );
}
