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
  readiness,
  type DomainStat,
} from "@/lib/storage";

const EXAM_FACTS = [
  { label: "Questions", value: "60 multiple-choice" },
  { label: "Time limit", value: "120 minutes" },
  { label: "Format", value: "Closed-book, proctored" },
  { label: "Scoring", value: "0 to 1000 scale" },
];

export default function Dashboard() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setAttempts(loadAttempts());
    setMounted(true);
  }, []);

  const stats: DomainStat[] = domainStats(attempts);
  const ready = readiness(attempts);
  const examCount = attempts.filter((a) => a.mode === "exam").length;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
          Claude Certified Architect: Foundations
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
          Practice for the CCA exam
        </h1>
        <p className="mt-3 max-w-2xl text-ink-600">
          {TOTAL_QUESTIONS} practice questions across all five competency
          domains, weighted to match the real blueprint. Take a full timed mock
          exam or drill a single domain with instant feedback.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/exam" className="btn-primary">
            Start mock exam
          </Link>
          <Link href="/practice" className="btn-ghost">
            Practice by domain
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
      {mounted && examCount > 0 && ready !== null && (
        <section className="card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
                Readiness estimate
              </h2>
              <p className="mt-1 text-3xl font-bold tabular-nums text-ink-900">
                {ready}
                <span className="text-lg font-medium text-ink-400"> / 1000</span>
              </p>
              <p className="text-sm text-ink-500">
                Average of your last {Math.min(3, examCount)} mock{" "}
                {examCount === 1 ? "exam" : "exams"} · assumed pass{" "}
                {ASSUMED_PASS_SCALED}
              </p>
            </div>
            <div
              className={`rounded-xl px-4 py-3 text-center ${
                ready >= ASSUMED_PASS_SCALED
                  ? "bg-green-100 text-green-800"
                  : "bg-clay-100 text-clay-800"
              }`}
            >
              <p className="text-sm font-bold">
                {ready >= ASSUMED_PASS_SCALED
                  ? "On track"
                  : "Keep studying"}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Domain blueprint */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink-900">
          Exam blueprint &amp; your accuracy
        </h2>
        <div className="card divide-y divide-ink-100">
          {DOMAINS.map((d) => {
            const stat = stats.find((s) => s.domain === d.id);
            const hasData = mounted && stat && stat.total > 0;
            const pct = hasData ? Math.round(stat!.accuracy * 100) : 0;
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
                      <span>Your accuracy</span>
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
                  <p className="mt-2 text-xs text-ink-400">
                    No attempts yet in this domain.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
