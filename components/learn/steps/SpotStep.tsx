"use client";

import { useState } from "react";
import type { SpotStep as SpotStepT } from "@/lib/course/types";
import { gradeSpot } from "@/lib/course/grade";
import { renderInline } from "../inline";
import { FeedbackPanel } from "../FeedbackPanel";
import { CheckControls } from "./CheckControls";

export function SpotStep({
  step,
  onChecked,
}: {
  step: SpotStepT;
  onChecked: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  function toggle(i: number) {
    if (checked) return;
    setSelected((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );
  }

  function onCheck() {
    const ok = gradeSpot(step, selected);
    setCorrect(ok);
    setChecked(true);
    onChecked(ok);
  }

  return (
    <div>
      <p className="text-lg font-semibold leading-snug text-ink-900">
        {renderInline(step.prompt)}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-400">
        Click the line(s) with the bug
        {step.language ? ` · ${step.language}` : ""}
      </p>

      <div className="mt-4 overflow-hidden rounded-xl border border-ink-200 font-mono text-xs">
        {step.lines.map((line, i) => {
          const isBuggy = step.buggyLines.includes(i);
          const isPicked = selected.includes(i);
          let cls = "bg-white hover:bg-ink-50";
          if (checked) {
            if (isBuggy && isPicked) cls = "bg-green-50 border-l-2 border-green-500";
            else if (isBuggy && !isPicked) cls = "bg-green-50/60 border-l-2 border-green-400";
            else if (!isBuggy && isPicked) cls = "bg-red-50 border-l-2 border-red-400";
            else cls = "bg-white";
          } else if (isPicked) {
            cls = "bg-clay-50 border-l-2 border-clay-400";
          }
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              disabled={checked}
              aria-pressed={isPicked}
              className={`flex w-full items-start gap-3 px-3 py-1 text-left transition-colors ${cls} ${
                checked ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <span className="select-none tabular-nums text-ink-300">
                {String(i + 1).padStart(2, " ")}
              </span>
              <span className="whitespace-pre-wrap break-words text-ink-800">
                {line || " "}
              </span>
              {checked && isBuggy && (
                <span className="ml-auto flex-shrink-0 text-[10px] font-semibold uppercase text-green-700">
                  bug
                </span>
              )}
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
