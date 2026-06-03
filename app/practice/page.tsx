"use client";

import { useMemo, useState } from "react";
import type { AttemptItem, DomainId } from "@/lib/types";
import { DOMAINS } from "@/lib/domains";
import { ALL_QUESTIONS } from "@/lib/questions";
import { buildPractice } from "@/lib/exam";
import { QuizRunner } from "@/components/QuizRunner";

const COUNT_OPTIONS = [10, 20, 30, 50];

export default function PracticePage() {
  const [selected, setSelected] = useState<Set<DomainId>>(
    () => new Set(DOMAINS.map((d) => d.id)),
  );
  const [count, setCount] = useState(20);
  const [items, setItems] = useState<AttemptItem[] | null>(null);

  const available = useMemo(() => {
    if (selected.size === 0) return 0;
    return ALL_QUESTIONS.filter((q) => selected.has(q.domain)).length;
  }, [selected]);

  if (items) {
    return (
      <QuizRunner
        items={items}
        mode="practice"
        instantFeedback
        domainsFilter={Array.from(selected)}
      />
    );
  }

  function toggle(id: DomainId) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const effectiveCount = Math.min(count, available);
  const canStart = selected.size > 0 && effectiveCount > 0;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink-900">Practice</h1>
        <p className="mt-2 text-ink-600">
          Drill specific domains with instant feedback and explanations after
          every question. No timer, just focus on learning.
        </p>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
          Choose domains
        </h2>
        <div className="mt-3 space-y-2">
          {DOMAINS.map((d) => {
            const on = selected.has(d.id);
            const inDomain = ALL_QUESTIONS.filter(
              (q) => q.domain === d.id,
            ).length;
            return (
              <button
                key={d.id}
                onClick={() => toggle(d.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                  on
                    ? "border-clay-400 bg-clay-50"
                    : "border-ink-200 bg-white hover:bg-ink-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded border text-xs font-bold ${
                      on
                        ? "border-clay-500 bg-clay-500 text-white"
                        : "border-ink-300 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className="font-medium text-ink-800">{d.name}</span>
                </div>
                <span className="text-xs text-ink-400">{inDomain} Q</span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex gap-2 text-xs">
          <button
            onClick={() => setSelected(new Set(DOMAINS.map((d) => d.id)))}
            className="font-semibold text-clay-600 hover:underline"
          >
            Select all
          </button>
          <span className="text-ink-300">·</span>
          <button
            onClick={() => setSelected(new Set())}
            className="font-semibold text-ink-500 hover:underline"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
          Number of questions
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {COUNT_OPTIONS.map((c) => (
            <button
              key={c}
              onClick={() => setCount(c)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                count === c
                  ? "border-clay-500 bg-clay-500 text-white"
                  : "border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-500">
          {available} questions available in your selection.{" "}
          {count > available && available > 0 && (
            <span className="text-clay-600">
              Using all {available}.
            </span>
          )}
        </p>
      </div>

      <button
        onClick={() => setItems(buildPractice(Array.from(selected), count))}
        disabled={!canStart}
        className="btn-primary w-full py-3 text-base"
      >
        {canStart
          ? `Start practice (${effectiveCount} question${effectiveCount === 1 ? "" : "s"})`
          : "Select at least one domain"}
      </button>
    </div>
  );
}
