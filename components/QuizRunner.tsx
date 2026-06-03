"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Attempt, AttemptItem, DomainId, Mode } from "@/lib/types";
import { DOMAIN_MAP } from "@/lib/domains";
import { grade, formatTime } from "@/lib/scoring";
import { newId, saveAttempt } from "@/lib/storage";
import { Results } from "./Results";

interface Props {
  items: AttemptItem[];
  mode: Mode;
  timedSeconds?: number;
  instantFeedback: boolean;
  domainsFilter: DomainId[] | null;
}

export function QuizRunner({
  items,
  mode,
  timedSeconds,
  instantFeedback,
  domainsFilter,
}: Props) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => items.map(() => null),
  );
  const [current, setCurrent] = useState(0);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(timedSeconds ?? 0);
  const [finalItems, setFinalItems] = useState<AttemptItem[]>([]);
  const [durationSec, setDurationSec] = useState(0);

  const startRef = useRef<number>(0);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const submittedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const doSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const elapsed = startRef.current
      ? (Date.now() - startRef.current) / 1000
      : 0;
    const graded = items.map((it, i) => ({
      ...it,
      selectedIndex: answersRef.current[i],
    }));
    const g = grade(graded);
    const attempt: Attempt = {
      id: newId(),
      mode,
      domainsFilter,
      startedAt: startRef.current,
      finishedAt: Date.now(),
      durationSec: elapsed,
      items: graded,
      rawCorrect: g.rawCorrect,
      rawTotal: g.rawTotal,
      scaledScore: g.scaledScore,
      passed: g.passed,
    };
    saveAttempt(attempt);
    setFinalItems(graded);
    setDurationSec(elapsed);
    setSubmitted(true);
  }, [items, mode, domainsFilter]);

  // Start clock on mount; run the countdown for timed sessions.
  useEffect(() => {
    startRef.current = Date.now();
    if (!timedSeconds) return;
    const stop = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    const tick = () => {
      if (submittedRef.current) {
        stop();
        return;
      }
      const remaining =
        timedSeconds - Math.floor((Date.now() - startRef.current) / 1000);
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        stop();
        doSubmit();
      }
    };
    tick();
    intervalRef.current = setInterval(tick, 1000);
    return stop;
  }, [timedSeconds, doSubmit]);

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-ink-900">
            {mode === "exam" ? "Mock exam results" : "Practice results"}
          </h1>
          <div className="flex gap-2">
            <Link href="/" className="btn-ghost">
              Dashboard
            </Link>
            <Link
              href={mode === "exam" ? "/exam" : "/practice"}
              className="btn-primary"
            >
              {mode === "exam" ? "New exam" : "New practice set"}
            </Link>
          </div>
        </div>
        <Results items={finalItems} durationSec={durationSec} mode={mode} />
      </div>
    );
  }

  const item = items[current];
  const selected = answers[current];
  const revealed = instantFeedback && selected !== null;
  const answeredCount = answers.filter((a) => a !== null).length;

  function choose(optIndex: number) {
    if (instantFeedback && answers[current] !== null) return; // locked
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optIndex;
      return next;
    });
  }

  function toggleFlag() {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(current)) next.delete(current);
      else next.add(current);
      return next;
    });
  }

  const isLast = current === items.length - 1;
  const d = DOMAIN_MAP[item.domain];

  // Coarse, threshold-based message for screen readers so a polite live region
  // announces only when the band changes (not every second).
  const timeWarning = !timedSeconds
    ? ""
    : secondsLeft <= 0
      ? "Time is up. Submitting your exam."
      : secondsLeft <= 60
        ? "Less than one minute remaining."
        : secondsLeft <= 300
          ? "Five minutes remaining."
          : "";

  return (
    <div className="space-y-5">
      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink-500">
            {mode === "exam" ? "Mock Exam" : "Practice"} · Question{" "}
            {current + 1} of {items.length}
          </p>
          <p className="text-xs text-ink-400">
            {answeredCount} answered · {items.length - answeredCount} remaining
          </p>
        </div>
        {timedSeconds ? (
          <div
            role="timer"
            aria-label={`Time remaining: ${formatTime(secondsLeft)}`}
            className={`rounded-xl px-4 py-2 text-right font-mono text-lg font-bold tabular-nums ${
              secondsLeft <= 60
                ? "bg-red-100 text-red-700"
                : secondsLeft <= 300
                  ? "bg-amber-100 text-amber-800"
                  : "bg-white text-ink-800"
            }`}
          >
            {formatTime(secondsLeft)}
            <span className="block text-[10px] font-medium uppercase tracking-wide text-ink-400">
              time left
            </span>
          </div>
        ) : (
          <button onClick={() => setConfirming(true)} className="btn-ghost">
            Finish &amp; score
          </button>
        )}
      </div>

      {/* Screen-reader-only time announcements (threshold-based, not per-second) */}
      <p className="sr-only" role="status" aria-live="assertive">
        {timeWarning}
      </p>

      {/* Progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-clay-500 transition-all"
          style={{ width: `${((current + 1) / items.length) * 100}%` }}
        />
      </div>

      {/* Question card */}
      <div className="card p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs font-semibold text-ink-600">
            {d.shortName}
          </span>
          <span className="text-xs capitalize text-ink-400">
            {item.difficulty}
          </span>
          <button
            onClick={toggleFlag}
            className={`ml-auto rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              flagged.has(current)
                ? "bg-amber-100 text-amber-800"
                : "text-ink-400 hover:bg-ink-100"
            }`}
          >
            {flagged.has(current) ? "★ Flagged" : "☆ Flag"}
          </button>
        </div>

        <p
          id="question-prompt"
          className="text-lg font-semibold leading-snug text-ink-900"
        >
          {item.prompt}
        </p>

        <div
          className="mt-4 space-y-2.5"
          role="radiogroup"
          aria-labelledby="question-prompt"
        >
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
                <span className="pt-0.5 text-ink-800">
                  {opt}
                  {showCorrect && (
                    <span className="sr-only"> (correct answer)</span>
                  )}
                  {showWrong && (
                    <span className="sr-only"> (your answer, incorrect)</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="mt-4 rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-700">
            <span
              className={`font-semibold ${
                selected === item.correctIndex
                  ? "text-green-700"
                  : "text-red-700"
              }`}
            >
              {selected === item.correctIndex ? "Correct. " : "Not quite. "}
            </span>
            {item.explanation}
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-ghost"
        >
          ← Previous
        </button>

        {isLast ? (
          <button onClick={() => setConfirming(true)} className="btn-primary">
            {mode === "exam" ? "Submit exam" : "Finish & score"}
          </button>
        ) : (
          <button
            onClick={() => setCurrent((c) => Math.min(items.length - 1, c + 1))}
            className="btn-primary"
          >
            Next →
          </button>
        )}
      </div>

      {/* Question navigator (exam only) */}
      {mode === "exam" && (
        <div className="card p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">
            Navigator
          </p>
          <div className="flex flex-wrap gap-1.5">
            {items.map((_, i) => {
              const isAnswered = answers[i] !== null;
              const isCurrent = i === current;
              const isFlagged = flagged.has(i);
              return (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-current={isCurrent ? "true" : undefined}
                  aria-label={`Question ${i + 1}, ${
                    isAnswered ? "answered" : "unanswered"
                  }${isFlagged ? ", flagged" : ""}${
                    isCurrent ? ", current" : ""
                  }`}
                  className={`relative h-8 w-8 rounded-lg text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "ring-2 ring-clay-500 ring-offset-1"
                      : ""
                  } ${
                    isAnswered
                      ? "bg-clay-500 text-white"
                      : "bg-ink-100 text-ink-500 hover:bg-ink-200"
                  }`}
                >
                  {i + 1}
                  {isFlagged && (
                    <span
                      className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Confirm submit modal */}
      {confirming && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-ink-950/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            onKeyDown={(e) => {
              if (e.key === "Escape") setConfirming(false);
            }}
            className="card w-full max-w-md p-6"
          >
            <h3 id="confirm-title" className="text-lg font-bold text-ink-900">
              {mode === "exam" ? "Submit your exam?" : "Finish this set?"}
            </h3>
            <p className="mt-2 text-sm text-ink-600">
              You answered {answeredCount} of {items.length} questions.
              {items.length - answeredCount > 0 && (
                <>
                  {" "}
                  The {items.length - answeredCount} unanswered{" "}
                  {items.length - answeredCount === 1 ? "question" : "questions"}{" "}
                  will be marked incorrect.
                </>
              )}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setConfirming(false)}
                className="btn-ghost"
                autoFocus
              >
                Keep working
              </button>
              <button onClick={doSubmit} className="btn-primary">
                {mode === "exam" ? "Submit exam" : "Score it"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
