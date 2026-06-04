// Validates the course lesson data for structural correctness AND grading
// self-consistency: every authored "correct answer" must actually grade as
// correct through the real graders in lib/course/grade.ts.
// Run with: npm run validate:course  (uses tsx to resolve the .ts imports)
import { ALL_LESSONS } from "../lib/course/lessons.ts";
import { isStepCorrect } from "../lib/course/grade.ts";

const DOMAINS = ["agentic", "claude-code", "prompt", "tools-mcp", "context"];
const KINDS = ["concept", "mcq", "multi", "order", "categorize", "build", "spot", "fill"];

let errors = 0;
let warns = 0;
const fail = (msg) => {
  errors++;
  console.error("  ✗", msg);
};
const warn = (msg) => {
  warns++;
  console.warn("  ⚠", msg);
};

// The correct response for each interactive kind (what a perfect learner submits).
function correctResponse(s) {
  switch (s.kind) {
    case "mcq":
      return s.answer;
    case "multi":
      return s.answers;
    case "order":
      return s.items;
    case "categorize":
      return s.pairs.map((p) => p.category);
    case "build":
      return s.blanks.map((b) => b.accept);
    case "spot":
      return s.buggyLines;
    case "fill":
      return s.accept[0];
    default:
      return null;
  }
}

const lessonIds = new Set();
const counts = {};
for (const k of KINDS) counts[k] = 0;

for (const l of ALL_LESSONS) {
  if (lessonIds.has(l.id)) fail(`duplicate lesson id: ${l.id}`);
  lessonIds.add(l.id);
  if (!DOMAINS.includes(l.domain)) fail(`${l.id}: bad domain "${l.domain}"`);
  if (!/^[a-z-]+-l\d\d$/.test(l.id)) warn(`${l.id}: id does not match <domain>-lNN`);
  if (!l.title?.trim()) fail(`${l.id}: empty title`);
  if (!Array.isArray(l.objectives) || l.objectives.length === 0) warn(`${l.id}: no objectives`);
  if (typeof l.checkCount !== "number" || l.checkCount < 0) fail(`${l.id}: bad checkCount`);
  if (!Array.isArray(l.steps) || l.steps.length === 0) {
    fail(`${l.id}: no steps`);
    continue;
  }

  const stepIds = new Set();
  const interactiveKinds = new Set();
  l.steps.forEach((s, i) => {
    counts[s.kind] = (counts[s.kind] ?? 0) + 1;
    if (!KINDS.includes(s.kind)) fail(`${l.id}[${i}]: unknown kind "${s.kind}"`);
    if (stepIds.has(s.id)) fail(`${l.id}: duplicate step id ${s.id}`);
    stepIds.add(s.id);

    if (s.kind === "concept") {
      if (!s.heading?.trim()) fail(`${s.id}: empty heading`);
      if (!Array.isArray(s.body) || s.body.length === 0) fail(`${s.id}: empty body`);
      return;
    }

    interactiveKinds.add(s.kind);
    if (!s.prompt?.trim()) fail(`${s.id}: empty prompt`);
    if (!s.explanation?.trim()) fail(`${s.id}: empty explanation`);

    switch (s.kind) {
      case "mcq":
        if (!(s.options?.length >= 2 && s.options.length <= 4)) fail(`${s.id}: mcq needs 2-4 options`);
        if (s.answer < 0 || s.answer >= (s.options?.length ?? 0)) fail(`${s.id}: mcq answer out of range`);
        break;
      case "multi":
        if (!(s.options?.length >= 2)) fail(`${s.id}: multi needs options`);
        if (!(s.answers?.length >= 1)) fail(`${s.id}: multi needs >=1 answer`);
        for (const a of s.answers ?? []) if (a < 0 || a >= s.options.length) fail(`${s.id}: multi answer ${a} out of range`);
        break;
      case "order":
        if (!(s.items?.length >= 2)) fail(`${s.id}: order needs >=2 items`);
        if (new Set(s.items).size !== s.items.length) fail(`${s.id}: order has duplicate items`);
        break;
      case "categorize":
        if (!(s.categories?.length >= 2)) fail(`${s.id}: categorize needs >=2 categories`);
        if (!(s.pairs?.length >= 2)) fail(`${s.id}: categorize needs >=2 pairs`);
        for (const p of s.pairs ?? []) if (!s.categories.includes(p.category)) fail(`${s.id}: pair category "${p.category}" not in categories`);
        break;
      case "build": {
        const markers = (s.template.match(/____/g) || []).length;
        if (markers !== s.blanks.length) fail(`${s.id}: ${markers} blanks in template vs ${s.blanks.length} defined`);
        for (const b of s.blanks ?? []) if (!b.choices.includes(b.accept)) fail(`${s.id}: accept "${b.accept}" not in choices`);
        break;
      }
      case "spot":
        if (!(s.lines?.length >= 1)) fail(`${s.id}: spot needs lines`);
        if (!(s.buggyLines?.length >= 1)) fail(`${s.id}: spot needs >=1 buggyLine`);
        for (const n of s.buggyLines ?? []) if (n < 0 || n >= s.lines.length) fail(`${s.id}: buggyLine ${n} out of range`);
        break;
      case "fill":
        if (!(s.accept?.length >= 1)) fail(`${s.id}: fill needs >=1 accepted answer`);
        break;
    }

    // Self-consistency: the authored answer must grade as correct.
    if (s.kind !== "concept") {
      const r = correctResponse(s);
      if (!isStepCorrect(s, r)) fail(`${s.id}: authored answer does not grade as correct (${s.kind})`);
    }
  });

  if (l.steps[0]?.kind !== "concept") warn(`${l.id}: does not open with a concept step`);
  if (l.steps[l.steps.length - 1]?.kind === "concept") warn(`${l.id}: ends on a concept (no closing exercise)`);
  if (interactiveKinds.size < 3) warn(`${l.id}: only ${interactiveKinds.size} distinct interactive kinds`);
}

console.log(`\nLessons: ${ALL_LESSONS.length}`);
const byDomain = {};
for (const d of DOMAINS) byDomain[d] = ALL_LESSONS.filter((l) => l.domain === d).length;
console.log("By domain:", JSON.stringify(byDomain));
console.log("Step kinds:", JSON.stringify(counts));

if (errors === 0) {
  console.log(`\nAll structural + grading checks passed ✓  (${warns} warning(s))`);
  process.exit(0);
} else {
  console.error(`\n${errors} error(s), ${warns} warning(s) ✗`);
  process.exit(1);
}
