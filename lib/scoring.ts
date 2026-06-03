import type { AttemptItem, DomainId, DomainResult } from "./types";
import { ASSUMED_PASS_SCALED, DOMAINS, SCALE_MAX } from "./domains";

export interface GradeResult {
  rawCorrect: number;
  rawTotal: number;
  scaledScore: number;
  passed: boolean;
  percent: number;
  domainResults: DomainResult[];
}

export function isCorrect(item: AttemptItem): boolean {
  return item.selectedIndex !== null && item.selectedIndex === item.correctIndex;
}

/**
 * Grade a set of answered items. The scaled score maps the proportion correct
 * onto the 0-1000 scale the exam uses. Because a full exam is sampled at the
 * domain weightings, this proportion already reflects the weighted blueprint.
 */
export function grade(items: AttemptItem[]): GradeResult {
  const rawTotal = items.length;
  const rawCorrect = items.filter(isCorrect).length;
  const percent = rawTotal === 0 ? 0 : rawCorrect / rawTotal;
  const scaledScore = Math.round(percent * SCALE_MAX);

  const byDomain = new Map<DomainId, { correct: number; total: number }>();
  for (const d of DOMAINS) byDomain.set(d.id, { correct: 0, total: 0 });
  for (const item of items) {
    const bucket = byDomain.get(item.domain);
    if (!bucket) continue;
    bucket.total += 1;
    if (isCorrect(item)) bucket.correct += 1;
  }

  const domainResults: DomainResult[] = DOMAINS.filter(
    (d) => (byDomain.get(d.id)?.total ?? 0) > 0,
  ).map((d) => {
    const b = byDomain.get(d.id)!;
    return { domain: d.id, correct: b.correct, total: b.total };
  });

  return {
    rawCorrect,
    rawTotal,
    scaledScore,
    passed: scaledScore >= ASSUMED_PASS_SCALED,
    percent,
    domainResults,
  };
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}
