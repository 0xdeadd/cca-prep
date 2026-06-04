import type { Attempt, DomainId } from "@/lib/types";
import { DOMAINS } from "@/lib/domains";
import { readiness } from "@/lib/storage";
import type { Lesson } from "./types";
import { ALL_LESSONS } from "./lessons";
import {
  isLessonComplete,
  lessonScore,
  type CourseStore,
} from "./progress";

export { ALL_LESSONS };
export const TOTAL_LESSONS = ALL_LESSONS.length;

const LESSON_MAP: Record<string, Lesson> = ALL_LESSONS.reduce(
  (acc, l) => {
    acc[l.id] = l;
    return acc;
  },
  {} as Record<string, Lesson>,
);

export function getLesson(id: string): Lesson | undefined {
  return LESSON_MAP[id];
}

export function lessonsByDomain(domain: DomainId): Lesson[] {
  return ALL_LESSONS.filter((l) => l.domain === domain);
}

export interface CourseModule {
  domain: DomainId;
  name: string;
  shortName: string;
  blurb: string;
  weight: number;
  lessons: Lesson[];
}

/** The course as 5 modules in exam-blueprint order, each with its lessons. */
export const COURSE_MODULES: CourseModule[] = DOMAINS.map((d) => ({
  domain: d.id,
  name: d.name,
  shortName: d.shortName,
  blurb: d.blurb,
  weight: d.weight,
  lessons: lessonsByDomain(d.id),
}));

/** Flattened lesson order across modules (the recommended path). */
export const LESSON_ORDER: Lesson[] = COURSE_MODULES.flatMap((m) => m.lessons);

export function lessonIndex(id: string): number {
  return LESSON_ORDER.findIndex((l) => l.id === id);
}

export function adjacentLessons(id: string): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const i = lessonIndex(id);
  return {
    prev: i > 0 ? LESSON_ORDER[i - 1] : null,
    next: i >= 0 && i < LESSON_ORDER.length - 1 ? LESSON_ORDER[i + 1] : null,
  };
}

/** The first not-yet-completed lesson in the recommended path. */
export function nextLesson(store: CourseStore): Lesson | null {
  for (const l of LESSON_ORDER) {
    if (!isLessonComplete(store[l.id])) return l;
  }
  return null;
}

export interface DomainSummary {
  domain: DomainId;
  total: number;
  completed: number;
  started: number;
  masteryPct: number | null;
}

export interface CourseSummary {
  totalLessons: number;
  completedLessons: number;
  startedLessons: number;
  pct: number;
  masteryPct: number | null;
  byDomain: DomainSummary[];
}

export function courseSummary(store: CourseStore): CourseSummary {
  const allScores: number[] = [];
  const byDomain: DomainSummary[] = COURSE_MODULES.map((m) => {
    let completed = 0;
    let started = 0;
    const scores: number[] = [];
    for (const l of m.lessons) {
      const lp = store[l.id];
      if (!lp) continue;
      if (lp.startedAt !== null) started += 1;
      if (isLessonComplete(lp)) {
        completed += 1;
        const s = lessonScore(lp);
        if (s !== null) {
          scores.push(s);
          allScores.push(s);
        }
      }
    }
    return {
      domain: m.domain,
      total: m.lessons.length,
      completed,
      started,
      masteryPct:
        scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : null,
    };
  });

  const completedLessons = byDomain.reduce((n, d) => n + d.completed, 0);
  const startedLessons = byDomain.reduce((n, d) => n + d.started, 0);
  return {
    totalLessons: TOTAL_LESSONS,
    completedLessons,
    startedLessons,
    pct: TOTAL_LESSONS === 0 ? 0 : Math.round((completedLessons / TOTAL_LESSONS) * 100),
    masteryPct:
      allScores.length > 0
        ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
        : null,
    byDomain,
  };
}

export type ReadinessBasis = "exam" | "course" | "exam+course" | null;

export interface CombinedReadiness {
  value: number | null; // 0..1000
  basis: ReadinessBasis;
  examReady: number | null;
  courseMastery: number | null; // 0..100
  completedLessons: number;
}

/**
 * A single readiness number that folds in course mastery. Exam attempts stay
 * the primary signal (0.6); course mastery contributes the rest (0.4). With no
 * exams yet, an estimate is derived from course mastery alone, clearly labeled.
 */
export function combinedReadiness(
  attempts: Attempt[],
  store: CourseStore,
): CombinedReadiness {
  const examReady = readiness(attempts);
  const summary = courseSummary(store);
  const courseMastery = summary.masteryPct;
  let value: number | null = null;
  let basis: ReadinessBasis = null;

  if (examReady !== null && courseMastery !== null) {
    value = Math.round(0.6 * examReady + 0.4 * courseMastery * 10);
    basis = "exam+course";
  } else if (examReady !== null) {
    value = examReady;
    basis = "exam";
  } else if (courseMastery !== null) {
    value = Math.round(courseMastery * 10);
    basis = "course";
  }

  return {
    value,
    basis,
    examReady,
    courseMastery,
    completedLessons: summary.completedLessons,
  };
}
