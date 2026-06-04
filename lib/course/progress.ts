import type { DomainId } from "@/lib/types";

/**
 * Course progress persistence. Mirrors lib/storage.ts conventions: a single
 * versioned localStorage key, SSR guards, try/catch JSON. Kept separate from
 * the exam-attempts store ("cca-prep:attempts:v1") so exam history is untouched.
 */

const KEY = "cca-prep:course-progress:v1";

export interface StepProgress {
  /** Was the learner's FIRST submission correct? (mastery signal) */
  firstTryCorrect: boolean;
  attempts: number;
  done: boolean;
}

export interface LessonProgress {
  lessonId: string;
  domain: DomainId;
  startedAt: number | null;
  completedAt: number | null;
  /** Index of the furthest step reached, for resume. */
  lastStep: number;
  /** Keyed by step id. */
  steps: Record<string, StepProgress>;
  /** End-of-lesson knowledge-check scaled score (0..1000), null until taken. */
  checkScore: number | null;
}

export type CourseStore = Record<string, LessonProgress>;

export function loadCourse(): CourseStore {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CourseStore;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed;
  } catch {
    return {};
  }
}

function saveCourse(store: CourseStore): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(store));
}

export function getLessonProgress(id: string): LessonProgress | undefined {
  return loadCourse()[id];
}

function blank(lessonId: string, domain: DomainId): LessonProgress {
  return {
    lessonId,
    domain,
    startedAt: null,
    completedAt: null,
    lastStep: 0,
    steps: {},
    checkScore: null,
  };
}

export function startLesson(lessonId: string, domain: DomainId): LessonProgress {
  const store = loadCourse();
  const lp = store[lessonId] ?? blank(lessonId, domain);
  if (lp.startedAt === null) lp.startedAt = Date.now();
  store[lessonId] = lp;
  saveCourse(store);
  return lp;
}

/** Record an interactive step result. firstTryCorrect is only set on attempt 1. */
export function recordStep(
  lessonId: string,
  domain: DomainId,
  stepId: string,
  correct: boolean,
): void {
  const store = loadCourse();
  const lp = store[lessonId] ?? blank(lessonId, domain);
  const prior = lp.steps[stepId];
  if (!prior) {
    lp.steps[stepId] = { firstTryCorrect: correct, attempts: 1, done: correct };
  } else {
    lp.steps[stepId] = {
      firstTryCorrect: prior.firstTryCorrect,
      attempts: prior.attempts + 1,
      done: prior.done || correct,
    };
  }
  store[lessonId] = lp;
  saveCourse(store);
}

export function setLastStep(lessonId: string, domain: DomainId, step: number): void {
  const store = loadCourse();
  const lp = store[lessonId] ?? blank(lessonId, domain);
  if (step > lp.lastStep) lp.lastStep = step;
  store[lessonId] = lp;
  saveCourse(store);
}

export function completeLesson(
  lessonId: string,
  domain: DomainId,
  checkScore: number | null,
): void {
  const store = loadCourse();
  const lp = store[lessonId] ?? blank(lessonId, domain);
  lp.completedAt = Date.now();
  if (checkScore !== null) lp.checkScore = checkScore;
  store[lessonId] = lp;
  saveCourse(store);
}

export function clearCourse(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}

/**
 * Per-lesson mastery (0..100), blending how many exercises were right on the
 * first try with the end-of-lesson check score. Returns null with no signal.
 */
export function lessonScore(lp: LessonProgress | undefined): number | null {
  if (!lp) return null;
  const done = Object.values(lp.steps).filter((s) => s.done);
  const exercise =
    done.length > 0
      ? (done.filter((s) => s.firstTryCorrect).length / done.length) * 100
      : null;
  const check = lp.checkScore !== null ? lp.checkScore / 10 : null;
  const signals = [exercise, check].filter((x): x is number => x !== null);
  if (signals.length === 0) return null;
  return Math.round(signals.reduce((a, b) => a + b, 0) / signals.length);
}

export function isLessonComplete(lp: LessonProgress | undefined): boolean {
  return !!lp && lp.completedAt !== null;
}
