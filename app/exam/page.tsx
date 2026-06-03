"use client";

import { useState } from "react";
import type { AttemptItem } from "@/lib/types";
import { buildExam } from "@/lib/exam";
import {
  DOMAINS,
  EXAM_QUESTION_COUNT,
  EXAM_DURATION_SEC,
  ASSUMED_PASS_SCALED,
} from "@/lib/domains";
import { QuizRunner } from "@/components/QuizRunner";

export default function ExamPage() {
  const [items, setItems] = useState<AttemptItem[] | null>(null);

  if (items) {
    return (
      <QuizRunner
        items={items}
        mode="exam"
        timedSeconds={EXAM_DURATION_SEC}
        instantFeedback={false}
        domainsFilter={null}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink-900">Mock exam</h1>
        <p className="mt-2 text-ink-600">
          A full-length simulation of the Claude Certified Architect:
          Foundations exam. {EXAM_QUESTION_COUNT} questions, sampled at the real
          domain weightings, with a {EXAM_DURATION_SEC / 60}-minute timer.
        </p>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
          Before you begin
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-ink-700">
          <li className="flex gap-2">
            <span className="text-clay-500">•</span> The {EXAM_DURATION_SEC / 60}
            -minute timer starts as soon as you press Begin and auto-submits at
            zero.
          </li>
          <li className="flex gap-2">
            <span className="text-clay-500">•</span> No feedback until you
            submit, just like the proctored, closed-book exam.
          </li>
          <li className="flex gap-2">
            <span className="text-clay-500">•</span> You can flag questions and
            jump around with the navigator. Unanswered questions count as
            incorrect.
          </li>
          <li className="flex gap-2">
            <span className="text-clay-500">•</span> Your score is reported on a
            0 to 1000 scale (assumed pass {ASSUMED_PASS_SCALED}; the official
            threshold is unpublished).
          </li>
        </ul>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {DOMAINS.map((d) => (
            <div
              key={d.id}
              className="flex items-center justify-between rounded-lg bg-ink-50 px-3 py-2 text-sm"
            >
              <span className="text-ink-700">{d.shortName}</span>
              <span className="font-semibold text-ink-900">
                {d.examQuestions} Q
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => setItems(buildExam())}
          className="btn-primary mt-6 w-full py-3 text-base"
        >
          Begin exam
        </button>
      </div>
    </div>
  );
}
