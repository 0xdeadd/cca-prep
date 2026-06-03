import type { AttemptItem, DomainId, Question } from "./types";
import { DOMAINS } from "./domains";
import { ALL_QUESTIONS, questionsByDomain } from "./questions";

/** Fisher-Yates shuffle, returns a new array. */
export function shuffle<T>(input: T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pick<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

/**
 * Turn a Question into a session item: options are shuffled and the correct
 * index is remapped so the answer position varies between sessions.
 */
export function instantiate(q: Question): AttemptItem {
  const order = shuffle(q.options.map((_, i) => i));
  const options = order.map((i) => q.options[i]);
  const correctIndex = order.indexOf(q.answer);
  return {
    questionId: q.id,
    domain: q.domain,
    difficulty: q.difficulty,
    prompt: q.prompt,
    options,
    correctIndex,
    selectedIndex: null,
    explanation: q.explanation,
  };
}

/**
 * Build a full mock exam: sample each domain at its exam weighting, then
 * shuffle the combined set so domains are interleaved.
 */
export function buildExam(): AttemptItem[] {
  const items: AttemptItem[] = [];
  for (const domain of DOMAINS) {
    const pool = questionsByDomain(domain.id);
    const chosen = pick(pool, domain.examQuestions);
    items.push(...chosen.map(instantiate));
  }
  return shuffle(items);
}

/**
 * Build a practice session from the selected domains (or all). Caps at the
 * number of available questions.
 */
export function buildPractice(
  domains: DomainId[] | null,
  count: number,
): AttemptItem[] {
  const pool =
    domains && domains.length > 0
      ? ALL_QUESTIONS.filter((q) => domains.includes(q.domain))
      : ALL_QUESTIONS;
  return pick(pool, count).map(instantiate);
}
