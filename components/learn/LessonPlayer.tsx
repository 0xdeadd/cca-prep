"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Lesson } from "@/lib/course/types";
import { isInteractive } from "@/lib/course/types";
import { DOMAIN_MAP } from "@/lib/domains";
import { adjacentLessons } from "@/lib/course";
import {
  completeLesson,
  getLessonProgress,
  lessonScore,
  recordStep,
  setLastStep,
  startLesson,
} from "@/lib/course/progress";
import { StepView, stepKindLabel } from "./StepView";
import { LessonCheck } from "./LessonCheck";
import { TutorPanel } from "./TutorPanel";

type Phase = "steps" | "check" | "done";

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [phase, setPhase] = useState<Phase>("steps");
  const [current, setCurrent] = useState(0);
  const [satisfied, setSatisfied] = useState<Set<number>>(new Set());
  const [checkScore, setCheckScore] = useState<number | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startLesson(lesson.id, lesson.domain);
  }, [lesson.id, lesson.domain]);

  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start" });
  }, [current, phase]);

  const step = lesson.steps[current];
  const domain = DOMAIN_MAP[lesson.domain];
  const isLast = current === lesson.steps.length - 1;
  const canContinue = step.kind === "concept" || satisfied.has(current);

  function onChecked(correct: boolean) {
    recordStep(lesson.id, lesson.domain, step.id, correct);
    setSatisfied((prev) => new Set(prev).add(current));
  }

  function advance() {
    if (!isLast) {
      const next = current + 1;
      setCurrent(next);
      setLastStep(lesson.id, lesson.domain, next);
      return;
    }
    // Past the last step: knowledge check, or complete directly.
    if (lesson.checkCount > 0) {
      setPhase("check");
    } else {
      completeLesson(lesson.id, lesson.domain, null);
      setPhase("done");
    }
  }

  function onCheckDone(score: number) {
    setCheckScore(score);
    completeLesson(lesson.id, lesson.domain, score);
    setPhase("done");
  }

  // ---- Completion screen --------------------------------------------------
  if (phase === "done") {
    const lp = getLessonProgress(lesson.id);
    const mastery = lessonScore(lp);
    const interactiveTotal = lesson.steps.filter(isInteractive).length;
    const firstTry = lp
      ? Object.values(lp.steps).filter((s) => s.firstTryCorrect).length
      : 0;
    const { next } = adjacentLessons(lesson.id);
    return (
      <div ref={topRef} className="mx-auto max-w-2xl space-y-6">
        <div className="card p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
            Lesson complete
          </p>
          <h1 className="mt-1 text-2xl font-bold text-ink-900">{lesson.title}</h1>
          {mastery !== null && (
            <p className="mt-4 text-5xl font-bold tabular-nums text-ink-900">
              {mastery}
              <span className="text-2xl font-medium text-ink-400">%</span>
            </p>
          )}
          <p className="mt-1 text-sm text-ink-500">lesson mastery</p>

          <div className="mt-6 grid grid-cols-2 gap-3 text-left">
            <div className="rounded-xl bg-ink-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                Exercises
              </p>
              <p className="mt-1 font-semibold tabular-nums text-ink-900">
                {firstTry} / {interactiveTotal} first try
              </p>
            </div>
            <div className="rounded-xl bg-ink-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                Knowledge check
              </p>
              <p className="mt-1 font-semibold tabular-nums text-ink-900">
                {checkScore !== null ? `${checkScore} / 1000` : "—"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {next ? (
            <Link href={`/learn/${next.id}`} className="btn-primary">
              Next lesson: {next.title} →
            </Link>
          ) : (
            <Link href="/exam" className="btn-primary">
              You finished the course · take a mock exam →
            </Link>
          )}
          <Link href="/learn" className="btn-ghost">
            Back to course
          </Link>
        </div>
      </div>
    );
  }

  // ---- Knowledge check ----------------------------------------------------
  if (phase === "check") {
    return (
      <div ref={topRef} className="mx-auto max-w-2xl">
        <LessonCheck
          domain={lesson.domain}
          count={lesson.checkCount}
          onDone={onCheckDone}
        />
      </div>
    );
  }

  // ---- Step walkthrough ---------------------------------------------------
  const pct = ((current + 1) / (lesson.steps.length + 1)) * 100;
  return (
    <div ref={topRef} className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <Link
            href="/learn"
            className="text-sm font-semibold text-clay-600 hover:underline"
          >
            ← {lesson.title}
          </Link>
          <p className="text-xs text-ink-400">
            Step {current + 1} of {lesson.steps.length} ·{" "}
            {stepKindLabel(step.kind)}
          </p>
        </div>
        <span className="flex-shrink-0 rounded-full bg-ink-100 px-2.5 py-0.5 text-xs font-semibold text-ink-600">
          {domain.shortName}
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-clay-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="card p-6">
        <StepView key={step.id} step={step} onChecked={onChecked} />
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-ghost"
        >
          ← Back
        </button>
        <button
          onClick={advance}
          disabled={!canContinue}
          className="btn-primary"
        >
          {isLast
            ? lesson.checkCount > 0
              ? "Knowledge check →"
              : "Finish lesson →"
            : "Continue →"}
        </button>
      </div>

      {!canContinue && (
        <p className="text-center text-xs text-ink-400">
          Check your answer to continue
        </p>
      )}

      <div className="pt-2">
        <TutorPanel key={step.id} lesson={lesson} step={step} />
      </div>
    </div>
  );
}
