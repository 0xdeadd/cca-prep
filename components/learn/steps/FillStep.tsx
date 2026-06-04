"use client";

import { useState } from "react";
import type { FillStep as FillStepT } from "@/lib/course/types";
import { gradeFill } from "@/lib/course/grade";
import { renderInline } from "../inline";
import { FeedbackPanel } from "../FeedbackPanel";
import { CheckControls } from "./CheckControls";

export function FillStep({
  step,
  onChecked,
}: {
  step: FillStepT;
  onChecked: (correct: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  function onCheck() {
    const ok = gradeFill(step, value);
    setCorrect(ok);
    setChecked(true);
    onChecked(ok);
  }

  const canCheck = value.trim().length > 0;

  return (
    <div>
      <p className="text-lg font-semibold leading-snug text-ink-900">
        {renderInline(step.prompt)}
      </p>

      <input
        type="text"
        value={value}
        disabled={checked}
        placeholder={step.placeholder ?? "Type your answer"}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && canCheck && !checked) onCheck();
        }}
        aria-label={step.prompt}
        className={`mt-4 w-full rounded-xl border px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-clay-400 ${
          checked
            ? correct
              ? "border-green-400 bg-green-50"
              : "border-red-400 bg-red-50"
            : "border-ink-200 bg-white"
        }`}
      />

      {checked && !correct && (
        <p className="mt-2 text-xs text-ink-500">
          Accepted answer:{" "}
          <code className="rounded bg-ink-100 px-1 py-0.5 font-mono text-ink-800">
            {step.accept[0]}
          </code>
        </p>
      )}

      {checked && <FeedbackPanel correct={correct} explanation={step.explanation} />}
      <CheckControls
        checked={checked}
        correct={correct}
        canCheck={canCheck}
        onCheck={onCheck}
        onRetry={() => setChecked(false)}
      />
    </div>
  );
}
