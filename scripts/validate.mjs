// Validates the question bank for structural correctness.
// Run with: npm run validate  (uses tsx to resolve the .ts imports)
import { ALL_QUESTIONS, QUESTION_COUNT_BY_DOMAIN, TOTAL_QUESTIONS } from "../lib/questions/index.ts";
import { DOMAINS, EXAM_QUESTION_COUNT } from "../lib/domains.ts";

let errors = 0;
const fail = (msg) => {
  errors++;
  console.error("  ✗", msg);
};

// 1. Unique IDs
const ids = new Set();
for (const q of ALL_QUESTIONS) {
  if (ids.has(q.id)) fail(`duplicate id: ${q.id}`);
  ids.add(q.id);
}

// 2. Each question: exactly 4 options, valid answer index, non-empty fields
for (const q of ALL_QUESTIONS) {
  if (q.options.length !== 4) fail(`${q.id} has ${q.options.length} options (expected 4)`);
  if (q.answer < 0 || q.answer >= q.options.length) fail(`${q.id} answer index ${q.answer} out of range`);
  if (!q.prompt?.trim()) fail(`${q.id} empty prompt`);
  if (!q.explanation?.trim()) fail(`${q.id} empty explanation`);
  if (new Set(q.options).size !== q.options.length) fail(`${q.id} has duplicate option text`);
  if (!["easy", "medium", "hard"].includes(q.difficulty)) fail(`${q.id} bad difficulty`);
}

// 3. Domain counts + exam-weight sanity
console.log(`Total questions: ${TOTAL_QUESTIONS}`);
let examSum = 0;
for (const d of DOMAINS) {
  const have = QUESTION_COUNT_BY_DOMAIN[d.id] ?? 0;
  examSum += d.examQuestions;
  const flag = have >= d.examQuestions ? "ok" : "SHORT";
  console.log(
    `  ${d.id.padEnd(12)} weight ${(d.weight * 100).toFixed(0).padStart(2)}%  exam ${String(d.examQuestions).padStart(2)}  bank ${String(have).padStart(3)}  [${flag}]`,
  );
  if (have < d.examQuestions) fail(`${d.id}: bank (${have}) < exam need (${d.examQuestions})`);
}
if (examSum !== EXAM_QUESTION_COUNT) fail(`exam question counts sum to ${examSum}, expected ${EXAM_QUESTION_COUNT}`);
console.log(`Exam blueprint sums to ${examSum} (expected ${EXAM_QUESTION_COUNT})`);

if (errors === 0) {
  console.log("\nAll checks passed ✓");
  process.exit(0);
} else {
  console.error(`\n${errors} error(s) found ✗`);
  process.exit(1);
}
