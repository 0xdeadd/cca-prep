"use client";

import { useMemo, useState } from "react";
import type { BuildStep as BuildStepT } from "@/lib/course/types";
import { gradeBuild } from "@/lib/course/grade";
import { seededShuffle } from "@/lib/course/shuffle";
import { renderInline } from "../inline";
import { FeedbackPanel } from "../FeedbackPanel";
import { CheckControls } from "./CheckControls";

export function BuildStep({
  step,
  onChecked,
}: {
  step: BuildStepT;
  onChecked: (correct: boolean) => void;
}) {
  const [values, setValues] = useState<(string | null)[]>(() =>
    step.blanks.map(() => null),
  );
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const parts = useMemo(() => step.template.split("____"), [step.template]);
  const choices = useMemo(
    () => step.blanks.map((b, bi) => seededShuffle(b.choices, `${step.id}-${bi}`)),
    [step.blanks, step.id],
  );

  function set(bi: number, v: string) {
    if (checked) return;
    setValues((prev) => {
      const next = [...prev];
      next[bi] = v || null;
      return next;
    });
  }

  function onCheck() {
    const ok = gradeBuild(
      step,
      values.map((v) => v ?? ""),
    );
    setCorrect(ok);
    setChecked(true);
    onChecked(ok);
  }

  const allFilled = values.every((v) => v !== null);

  return (
    <div>
      <p className="text-lg font-semibold leading-snug text-ink-900">
        {renderInline(step.prompt)}
      </p>

      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-ink-900 p-4 font-mono text-xs leading-relaxed text-ink-50">
        {step.language && (
          <span className="mb-2 block select-none text-[10px] font-semibold uppercase tracking-wide text-ink-400">
            {step.language}
          </span>
        )}
        {parts.map((part, i) => {
          const bi = i - 1;
          return (
            <span key={i}>
              {bi >= 0 && (
                <select
                  value={values[bi] ?? ""}
                  disabled={checked}
                  onChange={(e) => set(bi, e.target.value)}
                  aria-label={`Blank ${bi + 1}`}
                  className={`mx-0.5 inline-block rounded border px-1 py-0.5 align-baseline font-mono text-xs ${
                    checked
                      ? values[bi] === step.blanks[bi].accept
                        ? "border-green-400 bg-green-100 text-green-900"
                        : "border-red-400 bg-red-100 text-red-900"
                      : "border-clay-300 bg-clay-50 text-ink-900"
                  }`}
                >
                  <option value="" disabled>
                    ___
                  </option>
                  {choices[bi].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              )}
              {part}
            </span>
          );
        })}
      </pre>

      {checked && !correct && (
        <div className="mt-2 space-y-0.5 text-xs text-ink-500">
          {step.blanks.map((b, bi) =>
            values[bi] !== b.accept ? (
              <p key={bi}>
                Blank {bi + 1} should be{" "}
                <code className="rounded bg-ink-100 px-1 py-0.5 font-mono text-ink-800">
                  {b.accept}
                </code>
              </p>
            ) : null,
          )}
        </div>
      )}

      {checked && <FeedbackPanel correct={correct} explanation={step.explanation} />}
      <CheckControls
        checked={checked}
        correct={correct}
        canCheck={allFilled}
        onCheck={onCheck}
        onRetry={() => setChecked(false)}
      />
    </div>
  );
}
