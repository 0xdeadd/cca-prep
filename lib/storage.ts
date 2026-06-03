import type { Attempt, DomainId } from "./types";
import { DOMAINS } from "./domains";

const KEY = "cca-prep:attempts:v1";

export function loadAttempts(): Attempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Attempt[];
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a, b) => b.finishedAt - a.finishedAt);
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: Attempt): void {
  if (typeof window === "undefined") return;
  const all = loadAttempts();
  all.unshift(attempt);
  // Keep history bounded.
  const trimmed = all.slice(0, 100);
  window.localStorage.setItem(KEY, JSON.stringify(trimmed));
}

export function getAttempt(id: string): Attempt | undefined {
  return loadAttempts().find((a) => a.id === id);
}

export function clearAttempts(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}

export interface DomainStat {
  domain: DomainId;
  correct: number;
  total: number;
  accuracy: number; // 0..1
}

/** Aggregate per-domain accuracy across every answered item in history. */
export function domainStats(attempts: Attempt[]): DomainStat[] {
  const map = new Map<DomainId, { correct: number; total: number }>();
  for (const d of DOMAINS) map.set(d.id, { correct: 0, total: 0 });
  for (const attempt of attempts) {
    for (const item of attempt.items) {
      if (item.selectedIndex === null) continue;
      const bucket = map.get(item.domain);
      if (!bucket) continue;
      bucket.total += 1;
      if (item.selectedIndex === item.correctIndex) bucket.correct += 1;
    }
  }
  return DOMAINS.map((d) => {
    const b = map.get(d.id)!;
    return {
      domain: d.id,
      correct: b.correct,
      total: b.total,
      accuracy: b.total === 0 ? 0 : b.correct / b.total,
    };
  });
}

/** A simple readiness estimate from recent exam attempts (0..1000). */
export function readiness(attempts: Attempt[]): number | null {
  const exams = attempts.filter((a) => a.mode === "exam").slice(0, 3);
  if (exams.length === 0) return null;
  const avg =
    exams.reduce((sum, a) => sum + a.scaledScore, 0) / exams.length;
  return Math.round(avg);
}

export function newId(): string {
  // Avoid Date.now()/Math.random collisions for unique-enough ids client-side.
  return `att_${Math.random().toString(36).slice(2)}${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}
