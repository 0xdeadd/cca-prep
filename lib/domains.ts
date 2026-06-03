import type { Domain, DomainId } from "./types";

/**
 * The five competency domains of the Claude Certified Architect (CCA) -
 * Foundations exam, with their published weightings. The 60-question exam
 * counts below are derived from the weights and sum to exactly 60.
 */
export const DOMAINS: Domain[] = [
  {
    id: "agentic",
    name: "Agentic Architecture & Orchestration",
    shortName: "Agentic Architecture",
    weight: 0.27,
    examQuestions: 16,
    blurb:
      "Multi-agent systems, orchestration patterns, fallback loop design, and error recovery.",
    topics: [
      "Orchestrator-worker and subagent patterns",
      "The agent loop: gather context, act, verify, repeat",
      "When to use single-agent vs multi-agent",
      "Context isolation between agents",
      "Fallback loops, retries, and error recovery",
      "Parallelization and routing",
      "Evaluator-optimizer loops",
      "Stop conditions and guardrails",
    ],
  },
  {
    id: "claude-code",
    name: "Claude Code Configuration & Workflows",
    shortName: "Claude Code",
    weight: 0.2,
    examQuestions: 12,
    blurb:
      "CLAUDE.md configuration, hooks, skills, plugins, and MCP server setup inside Claude Code.",
    topics: [
      "CLAUDE.md memory (project, user, enterprise)",
      "Hooks and their events",
      "Agent Skills (SKILL.md, progressive disclosure)",
      "Plugins and marketplaces",
      "Slash commands and subagents",
      "settings.json and permissions",
      "MCP server configuration",
      "Output styles",
    ],
  },
  {
    id: "prompt",
    name: "Prompt Engineering & Structured Output",
    shortName: "Prompt Engineering",
    weight: 0.2,
    examQuestions: 12,
    blurb:
      "System prompts, prefilling, XML-tagged inputs, chain-of-thought steering, and structured output.",
    topics: [
      "System vs user prompts and role prompting",
      "XML-tagged inputs",
      "Prefilling the assistant turn",
      "Chain-of-thought and extended thinking",
      "Multishot / few-shot examples",
      "Being clear and direct",
      "Controlling output format",
      "Structured / JSON output via tools",
    ],
  },
  {
    id: "tools-mcp",
    name: "Tool Design & MCP Integration",
    shortName: "Tools & MCP",
    weight: 0.18,
    examQuestions: 11,
    blurb:
      "Designing tool schemas, building MCP servers, and client-server communication patterns.",
    topics: [
      "Tool use API: input_schema, tool_use, tool_result",
      "tool_choice modes and parallel tool use",
      "Writing effective tool descriptions",
      "MCP architecture: host, client, server",
      "MCP primitives: tools, resources, prompts",
      "MCP transports: stdio, Streamable HTTP, SSE",
      "Capability negotiation, sampling, roots",
      "Tool error handling",
    ],
  },
  {
    id: "context",
    name: "Context Management & Reliability",
    shortName: "Context & Reliability",
    weight: 0.15,
    examQuestions: 9,
    blurb:
      "Context window management, token budgeting, RAG architectures, and prompt caching.",
    topics: [
      "Context windows and the 1M-token beta",
      "Prompt caching: cache_control, TTL, breakpoints",
      "Token budgeting and counting",
      "RAG architectures",
      "Context compaction / summarization",
      "Citations",
      "Message Batches API",
      "Latency and reliability patterns",
    ],
  },
];

export const DOMAIN_MAP: Record<DomainId, Domain> = DOMAINS.reduce(
  (acc, d) => {
    acc[d.id] = d;
    return acc;
  },
  {} as Record<DomainId, Domain>,
);

export const EXAM_QUESTION_COUNT = 60;
export const EXAM_DURATION_SEC = 120 * 60; // 120 minutes
export const SCALE_MAX = 1000;

/**
 * Anthropic has not published the official passing threshold. This is an
 * ASSUMED pass mark (70%) used purely for self-assessment in this app and is
 * labeled as such everywhere it appears.
 */
export const ASSUMED_PASS_SCALED = 700;
