import type { DomainId } from "@/lib/types";

/**
 * The "learn by doing" course is data, not hardcoded JSX, mirroring the
 * question bank in lib/questions. A Lesson is an ordered sequence of steps:
 * `concept` steps teach, the rest are interactive exercises that auto-grade
 * in the browser (no backend, works offline).
 */

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "code"; lang?: string; code: string }
  | { type: "callout"; tone: "info" | "tip" | "warn"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] };

/** A teaching step. No grading. */
export interface ConceptStep {
  kind: "concept";
  id: string;
  heading: string;
  body: ContentBlock[];
}

/** Single correct answer. */
export interface McqStep {
  kind: "mcq";
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

/** Select all that apply. */
export interface MultiStep {
  kind: "multi";
  id: string;
  prompt: string;
  options: string[];
  answers: number[];
  explanation: string;
}

/** Arrange items into the one correct order. `items` are stored in order. */
export interface OrderStep {
  kind: "order";
  id: string;
  prompt: string;
  items: string[];
  explanation: string;
}

/** Sort items into buckets. */
export interface CategorizeStep {
  kind: "categorize";
  id: string;
  prompt: string;
  categories: string[];
  pairs: { text: string; category: string }[];
  explanation: string;
}

/** Fill the blanks in a real code/config snippet by picking the right token. */
export interface BuildStep {
  kind: "build";
  id: string;
  prompt: string;
  language: string;
  /** Contains one or more literal "____" markers, one per blank, in order. */
  template: string;
  blanks: { accept: string; choices: string[] }[];
  explanation: string;
}

/** Click the buggy line(s) in a snippet. */
export interface SpotStep {
  kind: "spot";
  id: string;
  prompt: string;
  language: string;
  lines: string[];
  buggyLines: number[];
  explanation: string;
}

/** Type a short answer; matched case-insensitively against `accept`. */
export interface FillStep {
  kind: "fill";
  id: string;
  prompt: string;
  accept: string[];
  placeholder?: string;
  explanation: string;
}

export type LessonStep =
  | ConceptStep
  | McqStep
  | MultiStep
  | OrderStep
  | CategorizeStep
  | BuildStep
  | SpotStep
  | FillStep;

export type InteractiveStep = Exclude<LessonStep, ConceptStep>;

export type StepKind = LessonStep["kind"];

export interface Lesson {
  /** "<domain>-lNN", e.g. "agentic-l01". */
  id: string;
  domain: DomainId;
  title: string;
  summary: string;
  estMinutes: number;
  objectives: string[];
  steps: LessonStep[];
  /** Number of bank questions in the end-of-lesson knowledge check. */
  checkCount: number;
}

export function isInteractive(step: LessonStep): step is InteractiveStep {
  return step.kind !== "concept";
}
