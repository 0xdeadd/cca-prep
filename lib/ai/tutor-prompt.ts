import type { ContentBlock, Lesson, LessonStep } from "@/lib/course/types";

export function tutorSystem(): string {
  return [
    "You are a friendly, concise tutor helping someone study for the Claude Certified Architect (CCA): Foundations exam.",
    "They are working through an interactive lesson. Help them UNDERSTAND rather than just handing over answers.",
    "Default to a short Socratic hint or a clear 2 to 4 sentence explanation in plain language. Only give the full answer if they explicitly ask for it.",
    "Stay on the lesson topic and on accurate, current Anthropic, Claude, and Model Context Protocol facts. If asked something off topic, gently redirect.",
    "Be warm and brief. Do not use em dashes.",
  ].join(" ");
}

function blocksToText(body: ContentBlock[]): string {
  return body
    .map((b) => {
      switch (b.type) {
        case "p":
        case "callout":
          return b.text;
        case "code":
          return `\n${b.code}\n`;
        case "list":
          return b.items.map((i) => `- ${i}`).join("\n");
      }
    })
    .join("\n");
}

const letter = (i: number) => String.fromCharCode(65 + i);

/** A readable description of the current step so the tutor can help in context. */
export function stepContext(lesson: Lesson, step: LessonStep): string {
  const head = `Lesson: "${lesson.title}". `;
  switch (step.kind) {
    case "concept":
      return `${head}The learner is reading a concept titled "${step.heading}":\n${blocksToText(step.body)}`;
    case "mcq":
      return `${head}Multiple-choice exercise: ${step.prompt}\nOptions:\n${step.options
        .map((o, i) => `${letter(i)}) ${o}`)
        .join("\n")}\nCorrect answer: ${letter(step.answer)}. Explanation: ${step.explanation}`;
    case "multi":
      return `${head}Select-all exercise: ${step.prompt}\nOptions:\n${step.options
        .map((o, i) => `${letter(i)}) ${o}`)
        .join("\n")}\nCorrect: ${step.answers.map(letter).join(", ")}. Explanation: ${step.explanation}`;
    case "order":
      return `${head}Sequencing exercise: ${step.prompt}\nCorrect order:\n${step.items
        .map((it, i) => `${i + 1}. ${it}`)
        .join("\n")}\nExplanation: ${step.explanation}`;
    case "categorize":
      return `${head}Sorting exercise: ${step.prompt}\nCorrect categorization:\n${step.pairs
        .map((p) => `- "${p.text}" -> ${p.category}`)
        .join("\n")}\nExplanation: ${step.explanation}`;
    case "build":
      return `${head}Fill-in-the-blank ${step.language} exercise: ${step.prompt}\nTemplate:\n${step.template}\nCorrect blank values (in order): ${step.blanks
        .map((b) => b.accept)
        .join(", ")}\nExplanation: ${step.explanation}`;
    case "spot":
      return `${head}Find-the-bug exercise: ${step.prompt}\nCode:\n${step.lines
        .map((l, i) => `${i + 1}: ${l}`)
        .join("\n")}\nThe buggy line(s): ${step.buggyLines.map((n) => n + 1).join(", ")}. Explanation: ${step.explanation}`;
    case "fill":
      return `${head}Recall exercise: ${step.prompt}\nAccepted answer(s): ${step.accept.join(
        ", ",
      )}. Explanation: ${step.explanation}`;
  }
}

export interface QuickAction {
  label: string;
  question: string;
}

export function quickActions(step: LessonStep): QuickAction[] {
  if (step.kind === "concept") {
    return [
      { label: "Explain simply", question: "Can you explain this concept a different, simpler way?" },
      { label: "Give an example", question: "Give me a concrete real-world example of this." },
      { label: "Why it matters", question: "Why does this matter for the exam and in practice?" },
    ];
  }
  return [
    { label: "Hint", question: "Give me a small hint without telling me the answer outright." },
    { label: "Why this answer?", question: "Once I've tried, explain why the correct answer is correct and why the others are wrong." },
    { label: "Go deeper", question: "Explain the underlying concept this exercise is testing." },
  ];
}
