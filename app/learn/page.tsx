"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  COURSE_MODULES,
  TOTAL_LESSONS,
  courseSummary,
  nextLesson,
  type CourseSummary,
} from "@/lib/course";
import {
  isLessonComplete,
  lessonScore,
  loadCourse,
  type CourseStore,
} from "@/lib/course/progress";

export default function LearnHome() {
  const [store, setStore] = useState<CourseStore>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setStore(loadCourse());
    setMounted(true);
  }, []);

  const summary: CourseSummary = courseSummary(store);
  const next = nextLesson(store);
  const started = summary.startedLessons > 0;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
          Learn by doing
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
          The CCA course
        </h1>
        <p className="mt-3 max-w-2xl text-ink-600">
          {TOTAL_LESSONS} hands-on lessons across all five exam domains. Every
          concept is followed immediately by an exercise you actually do, build
          a tool schema, sequence an agent loop, spot the bug, then a knowledge
          check from the question bank.
        </p>
        {mounted && (
          <div className="mt-5">
            {next ? (
              <Link href={`/learn/${next.id}`} className="btn-primary">
                {started ? "Continue" : "Start the course"}: {next.title} →
              </Link>
            ) : (
              <Link href="/exam" className="btn-primary">
                Course complete · take a mock exam →
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Overall progress */}
      {mounted && started && (
        <section className="card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
                Your progress
              </h2>
              <p className="mt-1 text-3xl font-bold tabular-nums text-ink-900">
                {summary.completedLessons}
                <span className="text-lg font-medium text-ink-400">
                  {" "}
                  / {summary.totalLessons} lessons
                </span>
              </p>
            </div>
            {summary.masteryPct !== null && (
              <div className="rounded-xl bg-ink-50 px-4 py-3 text-center">
                <p className="text-2xl font-bold tabular-nums text-ink-900">
                  {summary.masteryPct}%
                </p>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  avg mastery
                </p>
              </div>
            )}
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-clay-500 transition-all"
              style={{ width: `${summary.pct}%` }}
            />
          </div>
        </section>
      )}

      {/* Modules */}
      <section className="space-y-6">
        {COURSE_MODULES.map((m) => {
          const ds = summary.byDomain.find((d) => d.domain === m.domain);
          return (
            <div key={m.domain}>
              <div className="mb-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-ink-900">{m.name}</h2>
                  <p className="mt-0.5 text-sm text-ink-500">{m.blurb}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="text-sm font-bold text-clay-600">
                    {Math.round(m.weight * 100)}%
                  </p>
                  {mounted && ds && (
                    <p className="text-xs text-ink-400 tabular-nums">
                      {ds.completed}/{ds.total} done
                    </p>
                  )}
                </div>
              </div>
              <div className="card divide-y divide-ink-100">
                {m.lessons.map((l, i) => {
                  const lp = store[l.id];
                  const done = mounted && isLessonComplete(lp);
                  const inProgress = mounted && !done && lp?.startedAt != null;
                  const mastery = done ? lessonScore(lp) : null;
                  return (
                    <Link
                      key={l.id}
                      href={`/learn/${l.id}`}
                      className="flex items-center gap-4 p-4 transition-colors hover:bg-ink-50 sm:p-5"
                    >
                      <span
                        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          done
                            ? "bg-green-500 text-white"
                            : inProgress
                              ? "bg-clay-500 text-white"
                              : "bg-ink-100 text-ink-500"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-ink-900">{l.title}</p>
                        <p className="mt-0.5 truncate text-sm text-ink-500">
                          {l.summary}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        {done && mastery !== null ? (
                          <p className="text-sm font-bold tabular-nums text-green-700">
                            {mastery}%
                          </p>
                        ) : inProgress ? (
                          <p className="text-xs font-semibold text-clay-600">
                            In progress
                          </p>
                        ) : null}
                        <p className="text-xs text-ink-400">~{l.estMinutes} min</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
