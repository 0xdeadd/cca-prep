# CCA Prep

A practice-exam app for the **Claude Certified Architect (CCA): Foundations** certification. Built with Next.js (App Router), TypeScript, and Tailwind. All data and progress live client-side (no backend, no accounts), so it runs anywhere and works offline.

## What it does

- **Course (learn by doing)**: 20 hands-on lessons across all five domains. Each lesson interleaves short concepts with exercises you actually do, sequence an agent loop, sort patterns into buckets, fill in a tool schema, spot the bug in a prompt, then a knowledge check drawn from the question bank. Progress and per-domain mastery are saved and feed the dashboard.
- **Mock Exam**: a full 60-question simulation, sampled at the real domain weightings, with a live 120-minute countdown that auto-submits at zero. No feedback until you submit, just like the proctored closed-book exam. Flag questions and jump around with the navigator.
- **Practice**: pick one or more domains and a question count, get instant feedback and an explanation after every question.
- **Dashboard**: exam facts, the domain blueprint, a combined readiness estimate from your mock exams and course mastery, and per-domain progress.
- **History**: every attempt is saved to `localStorage`; reopen any attempt for a full per-question review with explanations.
- **AI tutor (optional)**: turn on a live tutor for hints and explanations on any lesson step. Two ways to power it, neither required for the course to work: run locally and it rides your Claude Code login (your Max/Pro subscription, no API key, no per-call cost), or paste your own Anthropic API key to use it anywhere. Configure it under the gear icon.

## The exam (blueprint)

60 multiple-choice questions, 120 minutes, closed-book, scored 0 to 1000.

| Domain | Weight | Questions / 60 | Bank |
|---|---|---|---|
| Agentic Architecture & Orchestration | 27% | 16 | 42 |
| Claude Code Configuration & Workflows | 20% | 12 | 31 |
| Prompt Engineering & Structured Output | 20% | 12 | 31 |
| Tool Design & MCP Integration | 18% | 11 | 28 |
| Context Management & Reliability | 15% | 9 | 23 |
| **Total** | **100%** | **60** | **155** |

> **Note on scoring:** Anthropic has not published the official passing threshold. This app uses an **assumed** pass mark of 700/1000 (70%) purely for self-assessment, and labels it as such everywhere it appears. This is an unofficial study aid, not affiliated with or endorsed by Anthropic.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build + typecheck
npm run start        # serve the production build
npm run validate     # validate the question bank
npm run validate:course  # validate lesson data + grading self-consistency
```

The AI tutor's local mode needs the Claude Code CLI installed and logged in (`claude login`). With no `ANTHROPIC_API_KEY` set, it uses your subscription. On a hosted deploy (no local CLI), use the bring-your-own-key option instead.

## Deploy

```bash
vercel --prod        # git stays disconnected; push to git separately
```

## Adding questions

Questions live in `lib/questions/<domain>.ts`. Each is a typed `Question`:

```ts
{
  id: "agentic-43",
  domain: "agentic",
  difficulty: "medium",
  prompt: "...",
  options: ["...", "...", "...", "..."], // exactly 4
  answer: 0,                              // index of the correct option
  explanation: "...",
}
```

Run `npm run validate` after editing to check counts, unique IDs, 4-option and valid-answer integrity, and that the exam blueprint still sums to 60. Option order is shuffled per session, so the correct answer's position varies between attempts.

## Course lessons

Lessons live in `lib/course/lessons.ts` as typed `Lesson` objects (see `lib/course/types.ts`). A lesson is an ordered list of steps: `concept` (teaching) plus eight interactive kinds (`mcq`, `multi`, `order`, `categorize`, `build`, `spot`, `fill`), each graded deterministically client-side by `lib/course/grade.ts`. Run `npm run validate:course` after editing to check structure and confirm every authored answer actually grades as correct.
