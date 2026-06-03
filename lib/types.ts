export type DomainId =
  | "agentic"
  | "claude-code"
  | "prompt"
  | "tools-mcp"
  | "context";

export type Difficulty = "easy" | "medium" | "hard";

export interface Domain {
  id: DomainId;
  name: string;
  shortName: string;
  /** Fraction of the exam, e.g. 0.27 */
  weight: number;
  /** Number of questions this domain contributes to a 60-question exam */
  examQuestions: number;
  blurb: string;
  topics: string[];
}

export interface Question {
  id: string;
  domain: DomainId;
  difficulty: Difficulty;
  prompt: string;
  /** Always 4 options. */
  options: string[];
  /** Index into `options` of the correct answer. */
  answer: number;
  explanation: string;
}

/** A question as it was actually shown in a session (options may be shuffled). */
export interface AttemptItem {
  questionId: string;
  domain: DomainId;
  difficulty: Difficulty;
  prompt: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number | null;
  explanation: string;
}

export type Mode = "exam" | "practice";

export interface Attempt {
  id: string;
  mode: Mode;
  /** Domains the practice session was restricted to (null = all / full exam). */
  domainsFilter: DomainId[] | null;
  startedAt: number;
  finishedAt: number;
  durationSec: number;
  items: AttemptItem[];
  rawCorrect: number;
  rawTotal: number;
  /** 0 - 1000 scaled score. */
  scaledScore: number;
  passed: boolean;
}

export interface DomainResult {
  domain: DomainId;
  correct: number;
  total: number;
}
