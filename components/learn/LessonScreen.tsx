"use client";

import { useState } from "react";
import Link from "next/link";
import type { Lesson } from "@/lib/course/types";
import { isInteractive } from "@/lib/course/types";
import { DOMAIN_MAP } from "@/lib/domains";
import { LessonPlayer } from "./LessonPlayer";

export function LessonScreen({ lesson }: { lesson: Lesson }) {
  const [started, setStarted] = useState(false);

  if (started) {
    return <LessonPlayer lesson={lesson} />;
  }

  const exercises = lesson.steps.filter(isInteractive).length;
  const concepts = lesson.steps.length - exercises;
  const domain = DOMAIN_MAP[lesson.domain];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/learn"
          className="text-sm font-semibold text-clay-600 hover:underline"
        >
          ← All lessons
        </Link>
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs font-semibold text-ink-600">
            {domain.shortName}
          </span>
          <span className="text-xs text-ink-400">~{lesson.estMinutes} min</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-900">
          {lesson.title}
        </h1>
        <p className="mt-2 text-ink-600">{lesson.summary}</p>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
          What you will be able to do
        </h2>
        <ul className="mt-3 space-y-2">
          {lesson.objectives.map((o, i) => (
            <li key={i} className="flex gap-3 text-sm text-ink-700">
              <span className="mt-0.5 flex-shrink-0 text-clay-500">✓</span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex gap-3 text-xs text-ink-400">
          <span>{concepts} concepts</span>
          <span>·</span>
          <span>{exercises} hands-on exercises</span>
          {lesson.checkCount > 0 && (
            <>
              <span>·</span>
              <span>{lesson.checkCount}-question check</span>
            </>
          )}
        </div>
      </div>

      <button
        onClick={() => setStarted(true)}
        className="btn-primary w-full py-3 text-base"
      >
        Start lesson
      </button>
    </div>
  );
}
