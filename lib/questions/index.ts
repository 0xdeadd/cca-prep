import type { DomainId, Question } from "../types";
import { agenticQuestions } from "./agentic";
import { claudeCodeQuestions } from "./claude-code";
import { promptQuestions } from "./prompt";
import { toolsMcpQuestions } from "./tools-mcp";
import { contextQuestions } from "./context";

export const ALL_QUESTIONS: Question[] = [
  ...agenticQuestions,
  ...claudeCodeQuestions,
  ...promptQuestions,
  ...toolsMcpQuestions,
  ...contextQuestions,
];

export function questionsByDomain(domain: DomainId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.domain === domain);
}

export const QUESTION_COUNT_BY_DOMAIN: Record<DomainId, number> =
  ALL_QUESTIONS.reduce(
    (acc, q) => {
      acc[q.domain] = (acc[q.domain] ?? 0) + 1;
      return acc;
    },
    {} as Record<DomainId, number>,
  );

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
