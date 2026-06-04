"use client";

import { useState } from "react";
import type { OrderStep as OrderStepT } from "@/lib/course/types";
import { gradeOrder } from "@/lib/course/grade";
import { seededShuffle } from "@/lib/course/shuffle";
import { renderInline } from "../inline";
import { FeedbackPanel } from "../FeedbackPanel";
import { CheckControls } from "./CheckControls";

export function OrderStep({
  step,
  onChecked,
}: {
  step: OrderStepT;
  onChecked: (correct: boolean) => void;
}) {
  const [order, setOrder] = useState<string[]>(() =>
    seededShuffle(step.items, step.id),
  );
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  function move(i: number, dir: -1 | 1) {
    if (checked) return;
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function onCheck() {
    const ok = gradeOrder(step, order);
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
        Use the arrows to put these in the correct order
      </p>

      <ol className="mt-4 space-y-2">
        {order.map((item, i) => {
          const inPlace = checked && order[i] === step.items[i];
          const outOfPlace = checked && order[i] !== step.items[i];
          return (
            <li
              key={item}
              className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                inPlace
                  ? "border-green-400 bg-green-50"
                  : outOfPlace
                    ? "border-red-400 bg-red-50"
                    : "border-ink-200 bg-white"
              }`}
            >
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-ink-100 text-xs font-bold tabular-nums text-ink-500">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 text-ink-800">{item}</span>
              {!checked && (
                <span className="flex flex-shrink-0 flex-col">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label={`Move "${item}" up`}
                    className="px-1.5 text-ink-400 hover:text-ink-800 disabled:opacity-30"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === order.length - 1}
                    aria-label={`Move "${item}" down`}
                    className="px-1.5 text-ink-400 hover:text-ink-800 disabled:opacity-30"
                  >
                    ▼
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {checked && <FeedbackPanel correct={correct} explanation={step.explanation} />}
      <CheckControls
        checked={checked}
        correct={correct}
        canCheck
        onCheck={onCheck}
        onRetry={() => setChecked(false)}
      />
    </div>
  );
}
