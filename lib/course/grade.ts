import type {
  BuildStep,
  CategorizeStep,
  FillStep,
  InteractiveStep,
  McqStep,
  MultiStep,
  OrderStep,
  SpotStep,
} from "./types";

/** The learner's in-progress response for an interactive step. */
export type StepResponse =
  | number // mcq: selected option index
  | number[] // multi / spot: selected indices
  | string[] // order: ordered items · build: value per blank
  | Array<string | null> // categorize: category per pair (parallel to pairs)
  | string; // fill: typed text

export function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,;:'"`]+$/g, "");
}

function sameSet(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((x) => setB.has(x));
}

function sameOrder(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

export const gradeMcq = (step: McqStep, r: number | null): boolean =>
  r !== null && r === step.answer;

export const gradeMulti = (step: MultiStep, r: number[]): boolean =>
  sameSet(r, step.answers);

export const gradeOrder = (step: OrderStep, r: string[]): boolean =>
  sameOrder(r, step.items);

export const gradeCategorize = (
  step: CategorizeStep,
  r: Array<string | null>,
): boolean =>
  step.pairs.length === r.length &&
  step.pairs.every((p, i) => r[i] === p.category);

export const gradeBuild = (step: BuildStep, r: string[]): boolean =>
  step.blanks.length === r.length &&
  step.blanks.every((b, i) => r[i] === b.accept);

export const gradeSpot = (step: SpotStep, r: number[]): boolean =>
  sameSet(r, step.buggyLines);

export const gradeFill = (step: FillStep, r: string): boolean => {
  const norm = normalize(r);
  return norm.length > 0 && step.accept.some((a) => normalize(a) === norm);
};

/** Generic dispatcher used by the validator and any non-component caller. */
export function isStepCorrect(
  step: InteractiveStep,
  response: StepResponse,
): boolean {
  switch (step.kind) {
    case "mcq":
      return gradeMcq(step, response as number | null);
    case "multi":
      return gradeMulti(step, response as number[]);
    case "order":
      return gradeOrder(step, response as string[]);
    case "categorize":
      return gradeCategorize(step, response as Array<string | null>);
    case "build":
      return gradeBuild(step, response as string[]);
    case "spot":
      return gradeSpot(step, response as number[]);
    case "fill":
      return gradeFill(step, response as string);
  }
}
