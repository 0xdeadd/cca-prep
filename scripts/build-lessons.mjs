// Serializes the course-authoring workflow output into lib/course/lessons.ts.
// Normalizes every step down to exactly the fields its `kind` requires (so the
// generated TS typechecks against the discriminated union in lib/course/types),
// assigns deterministic step ids, and bakes in an end-of-lesson checkCount.
//
// Usage: node scripts/build-lessons.mjs <workflow-output.json> [checkCount]
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const src = process.argv[2];
const CHECK_COUNT = Number(process.argv[3] ?? 3);
if (!src) {
  console.error("usage: node scripts/build-lessons.mjs <workflow-output.json> [checkCount]");
  process.exit(1);
}

const raw = JSON.parse(readFileSync(src, "utf8"));
const lessonsIn = raw?.result?.lessons ?? raw?.lessons;
if (!Array.isArray(lessonsIn)) {
  console.error("Could not find a lessons array at .result.lessons or .lessons");
  process.exit(1);
}

const DOMAIN_ORDER = ["agentic", "claude-code", "prompt", "tools-mcp", "context"];

const pad = (n) => String(n).padStart(2, "0");
const str = (v) => (typeof v === "string" ? v : "");
const arr = (v) => (Array.isArray(v) ? v : []);

function normBlock(b) {
  switch (b?.type) {
    case "p":
      return { type: "p", text: str(b.text) };
    case "code": {
      const out = { type: "code", code: str(b.code) };
      if (b.lang) out.lang = str(b.lang);
      return out;
    }
    case "callout":
      return { type: "callout", tone: ["info", "tip", "warn"].includes(b.tone) ? b.tone : "info", text: str(b.text) };
    case "list": {
      const out = { type: "list", items: arr(b.items).map(str) };
      if (b.ordered) out.ordered = true;
      return out;
    }
    default:
      return { type: "p", text: str(b?.text) };
  }
}

const warnings = [];
function normStep(step, lessonId, i) {
  const id = `${lessonId}-s${pad(i + 1)}`;
  const k = step?.kind;
  switch (k) {
    case "concept":
      return { kind: "concept", id, heading: str(step.heading), body: arr(step.body).map(normBlock) };
    case "mcq": {
      const options = arr(step.options).map(str);
      const answer = Number(step.answer ?? 0);
      if (answer < 0 || answer >= options.length) warnings.push(`${id}: mcq answer ${answer} out of range`);
      return { kind: "mcq", id, prompt: str(step.prompt), options, answer, explanation: str(step.explanation) };
    }
    case "multi": {
      const options = arr(step.options).map(str);
      const answers = arr(step.answers).map(Number);
      if (!answers.length) warnings.push(`${id}: multi has no correct answers`);
      return { kind: "multi", id, prompt: str(step.prompt), options, answers, explanation: str(step.explanation) };
    }
    case "order":
      return { kind: "order", id, prompt: str(step.prompt), items: arr(step.items).map(str), explanation: str(step.explanation) };
    case "categorize": {
      const categories = arr(step.categories).map(str);
      const pairs = arr(step.pairs).map((p) => ({ text: str(p.text), category: str(p.category) }));
      for (const p of pairs) if (!categories.includes(p.category)) warnings.push(`${id}: categorize pair category "${p.category}" not in categories`);
      return { kind: "categorize", id, prompt: str(step.prompt), categories, pairs, explanation: str(step.explanation) };
    }
    case "build": {
      const template = str(step.template);
      const blanks = arr(step.blanks).map((b) => ({ accept: str(b.accept), choices: arr(b.choices).map(str) }));
      const markers = (template.match(/____/g) || []).length;
      if (markers !== blanks.length) warnings.push(`${id}: build has ${markers} ____ markers but ${blanks.length} blanks`);
      for (const b of blanks) if (!b.choices.includes(b.accept)) warnings.push(`${id}: build accept "${b.accept}" not in choices`);
      return { kind: "build", id, prompt: str(step.prompt), language: str(step.language) || "text", template, blanks, explanation: str(step.explanation) };
    }
    case "spot": {
      const lines = arr(step.lines).map(str);
      const buggyLines = arr(step.buggyLines).map(Number);
      for (const n of buggyLines) if (n < 0 || n >= lines.length) warnings.push(`${id}: spot buggyLine ${n} out of range`);
      return { kind: "spot", id, prompt: str(step.prompt), language: str(step.language) || "text", lines, buggyLines, explanation: str(step.explanation) };
    }
    case "fill": {
      const out = { kind: "fill", id, prompt: str(step.prompt), accept: arr(step.accept).map(str), explanation: str(step.explanation) };
      if (step.placeholder) out.placeholder = str(step.placeholder);
      return out;
    }
    default:
      warnings.push(`${id}: unknown step kind "${k}" dropped`);
      return null;
  }
}

const lessons = lessonsIn
  .map((l) => {
    const steps = arr(l.steps)
      .map((s, i) => normStep(s, l.id, i))
      .filter(Boolean);
    return {
      id: str(l.id),
      domain: str(l.domain),
      title: str(l.title),
      summary: str(l.summary),
      estMinutes: Number(l.estMinutes ?? 10),
      objectives: arr(l.objectives).map(str),
      steps,
      checkCount: CHECK_COUNT,
    };
  })
  .sort((a, b) => {
    const da = DOMAIN_ORDER.indexOf(a.domain);
    const db = DOMAIN_ORDER.indexOf(b.domain);
    return da !== db ? da - db : a.id.localeCompare(b.id);
  });

const header = `// AUTO-GENERATED by scripts/build-lessons.mjs from the course-authoring
// workflow output. Hand-editable, but regenerating overwrites it.
// ${lessons.length} lessons across ${new Set(lessons.map((l) => l.domain)).size} domains.
import type { Lesson } from "./types";

export const ALL_LESSONS: Lesson[] = `;

writeFileSync(join(ROOT, "lib/course/lessons.ts"), header + JSON.stringify(lessons, null, 2) + ";\n");

const stepCount = lessons.reduce((n, l) => n + l.steps.length, 0);
const interactive = lessons.reduce((n, l) => n + l.steps.filter((s) => s.kind !== "concept").length, 0);
console.log(`Wrote lib/course/lessons.ts: ${lessons.length} lessons, ${stepCount} steps (${interactive} interactive).`);
for (const d of DOMAIN_ORDER) {
  const ls = lessons.filter((l) => l.domain === d);
  console.log(`  ${d.padEnd(12)} ${ls.length} lessons`);
}
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s) to review:`);
  for (const w of warnings) console.log("  ⚠", w);
} else {
  console.log("\nNo structural warnings.");
}
