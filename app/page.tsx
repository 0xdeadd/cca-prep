"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  DOMAINS,
  EXAM_QUESTION_COUNT,
  ASSUMED_PASS_SCALED,
} from "@/lib/domains";
import { TOTAL_QUESTIONS } from "@/lib/questions";
import type { Attempt } from "@/lib/types";
import {
  domainStats,
  loadAttempts,
  type DomainStat,
} from "@/lib/storage";
import {
  TOTAL_LESSONS,
  combinedReadiness,
  courseSummary,
  nextLesson,
} from "@/lib/course";
import { loadCourse, type CourseStore } from "@/lib/course/progress";

const EXAM_FACTS = [
  { label: "Questions", value: "60 multiple-choice" },
  { label: "Time limit", value: "120 minutes" },
  { label: "Format", value: "Closed-book, proctored" },
  { label: "Scoring", value: "0 to 1000 scale" },
];

const READINESS_BASIS_LABEL: Record<string, string> = {
  exam: "from your recent mock exams",
  course: "estimated from course mastery",
  "exam+course": "from mock exams + course mastery",
};

export default function Dashboard() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [course, setCourse] = useState<CourseStore>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setAttempts(loadAttempts());
    setCourse(loadCourse());
    setMounted(true);
  }, []);

  const stats: DomainStat[] = domainStats(attempts);
  const summary = courseSummary(course);
  const ready = combinedReadiness(attempts, course);
  const examCount = attempts.filter((a) => a.mode === "exam").length;
  const courseStarted = summary.startedLessons > 0;
  const next = nextLesson(course);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
          Claude Certified Architect: Foundations
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
          Learn it, then prove it
        </h1>
        <p className="mt-3 max-w-2xl text-ink-600">
          A hands-on course of {TOTAL_LESSONS} learn-by-doing lessons plus{" "}
          {TOTAL_QUESTIONS} practice questions across all five competency
          domains, weighted to the real blueprint. Work through the course, drill
          a domain, then take a full timed mock exam.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={next ? `/learn/${next.id}` : "/learn"} className="btn-primary">
            {mounted && courseStarted ? "Continue the course" : "Start the course"}
          </Link>
          <Link href="/exam" className="btn-ghost">
            Mock exam
          </Link>
          <Link href="/practice" className="btn-ghost">
            Practice
          </Link>
        </div>
      </section>

      {/* Exam facts */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {EXAM_FACTS.map((f) => (
          <div key={f.label} className="card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
              {f.label}
            </p>
            <p className="mt-1 font-semibold text-ink-900">{f.value}</p>
          </div>
        ))}
      </section>

      {/* Readiness */}
      {mounted && ready.value !== null && (
        <section className="card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
                Readiness estimate
              </h2>
              <p className="mt-1 text-3xl font-bold tabular-nums text-ink-900">
                {ready.value}
                <span className="text-lg font-medium text-ink-400"> / 1000</span>
              </p>
              <p className="text-sm text-ink-500">
                {READINESS_BASIS_LABEL[ready.basis ?? "exam"]} · assumed pass{" "}
                {ASSUMED_PASS_SCALED}
              </p>
            </div>
            <div
              className={`rounded-xl px-4 py-3 text-center ${
                ready.value >= ASSUMED_PASS_SCALED
                  ? "bg-green-100 text-green-800"
                  : "bg-clay-100 text-clay-800"
              }`}
            >
              <p className="text-sm font-bold">
                {ready.value >= ASSUMED_PASS_SCALED ? "On track" : "Keep studying"}
              </p>
            </div>
          </div>
          {(examCount > 0 || courseStarted) && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 border-t border-ink-100 pt-4 text-xs text-ink-500">
              {examCount > 0 && (
                <span>
                  {examCount} mock {examCount === 1 ? "exam" : "exams"} taken
                </span>
              )}
              {courseStarted && (
                <span>
                  {summary.completedLessons}/{summary.totalLessons} lessons
                  {summary.masteryPct !== null
                    ? ` · ${summary.masteryPct}% mastery`
                    : ""}
                </span>
              )}
            </div>
          )}
        </section>
      )}

      {/* Course progress CTA */}
      {mounted && courseStarted && next && (
        <section className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
              Pick up where you left off
            </h2>
            <p className="mt-1 font-semibold text-ink-900">{next.title}</p>
            <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-ink-100">
              <div
                className="h-full rounded-full bg-clay-500"
                style={{ width: `${summary.pct}%` }}
              />
            </div>
          </div>
          <Link href={`/learn/${next.id}`} className="btn-primary flex-shrink-0">
            Continue →
          </Link>
        </section>
      )}

      {/* Domain blueprint */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink-900">
          Exam blueprint &amp; your progress
        </h2>
        <div className="card divide-y divide-ink-100">
          {DOMAINS.map((d) => {
            const stat = stats.find((s) => s.domain === d.id);
            const hasData = mounted && stat && stat.total > 0;
            const pct = hasData ? Math.round(stat!.accuracy * 100) : 0;
            const ds = summary.byDomain.find((x) => x.domain === d.id);
            const hasCourse = mounted && ds && ds.completed > 0;
            return (
              <div key={d.id} className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-ink-900">{d.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-500">{d.blurb}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-sm font-bold text-clay-600">
                      {Math.round(d.weight * 100)}%
                    </p>
                    <p className="text-xs text-ink-400">
                      {d.examQuestions} of {EXAM_QUESTION_COUNT}
                    </p>
                  </div>
                </div>
                {hasData ? (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-ink-500">
                      <span>Exam accuracy</span>
                      <span className="tabular-nums">
                        {stat!.correct}/{stat!.total} · {pct}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink-100">
                      <div
                        className={`h-full rounded-full ${
                          pct >= 70
                            ? "bg-green-500"
                            : pct >= 50
                              ? "bg-amber-500"
                              : "bg-clay-500"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  !hasCourse && (
                    <p className="mt-2 text-xs text-ink-400">
                      No attempts yet in this domain.
                    </p>
                  )
                )}
                {hasCourse && (
                  <div className="mt-2 flex items-center justify-between text-xs text-ink-500">
                    <span>Course</span>
                    <span className="tabular-nums">
                      {ds!.completed}/{ds!.total} lessons
                      {ds!.masteryPct !== null ? ` · ${ds!.masteryPct}% mastery` : ""}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
