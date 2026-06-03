import type { Question } from "../types";

export const agenticQuestions: Question[] = [
  {
    id: "agentic-01",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "A task has a fixed, predictable sequence of steps and known inputs at each stage. According to Anthropic's guidance on building effective agents, what should you reach for first?",
    options: [
      "A deterministic workflow that chains predefined steps",
      "A fully autonomous agent that decides each step at runtime",
      "A multi-agent orchestrator with several specialized subagents",
      "A single prompt with no tools",
    ],
    answer: 0,
    explanation:
      "Anthropic distinguishes workflows (LLMs and tools orchestrated through predefined code paths) from agents (LLMs dynamically directing their own processes). When steps are predictable, a workflow is more reliable, cheaper, and easier to debug. Reserve autonomous agents for open-ended problems where you can't hardcode the path.",
  },
  {
    id: "agentic-02",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "Which sequence best describes the core agent loop?",
    options: [
      "Gather context, take action, verify the result, then repeat until done",
      "Generate output, ask the user to confirm, then stop",
      "Plan everything upfront, execute the plan, never revisit it",
      "Call every available tool once, then summarize",
    ],
    answer: 0,
    explanation:
      "An agent operates in a loop: it gathers context, takes an action (often a tool call), verifies the result, and repeats. The ability to observe results and adjust is what distinguishes an agent from a one-shot prompt.",
  },
  {
    id: "agentic-03",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "In an orchestrator-workers pattern, what is the orchestrator's primary responsibility?",
    options: [
      "Dynamically break the task into subtasks, delegate them to workers, and synthesize the results",
      "Execute every subtask itself without delegating",
      "Hold the only tool definitions while workers stay tool-less",
      "Replace the need for any verification step",
    ],
    answer: 0,
    explanation:
      "In the orchestrator-workers pattern, a central LLM dynamically decomposes the task, delegates subtasks to worker LLMs, and synthesizes their outputs. The decomposition is determined at runtime by the model, which is what separates it from a fixed parallelization workflow.",
  },
  {
    id: "agentic-04",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Why is giving each subagent its own context window a key advantage of multi-agent designs?",
    options: [
      "Each subagent can explore deeply without polluting the others' context, and results are condensed before returning",
      "It guarantees the overall token cost will be lower than a single agent",
      "It removes the need for the lead agent to do any synthesis",
      "It makes every subagent share the same memory automatically",
    ],
    answer: 0,
    explanation:
      "Separate context windows let each subagent dig into its slice of the problem in detail, then return a condensed summary. This keeps the orchestrator's context focused. The tradeoff is higher total token usage, not lower, because work is spread across multiple contexts.",
  },
  {
    id: "agentic-05",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "An agent calls a tool that returns an error. What is the most robust way to let the agent recover?",
    options: [
      "Return the error back to the model as a tool result (e.g. with is_error set) so it can adjust its next action",
      "Silently drop the error and continue as if the call succeeded",
      "Immediately terminate the entire session",
      "Strip all error detail and return an empty string",
    ],
    answer: 0,
    explanation:
      "Surfacing the error to the model as a tool_result (with is_error: true and a useful message) lets the agent reason about what went wrong and try a different approach. Hiding or swallowing errors removes the agent's ability to self-correct.",
  },
  {
    id: "agentic-06",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "You build an agent loop with no explicit stop condition or iteration cap. What is the most likely failure mode?",
    options: [
      "The agent can loop indefinitely, burning tokens and cost without converging",
      "The agent will always stop after exactly one tool call",
      "The model will refuse to use any tools",
      "Parallel tool use will be silently disabled",
    ],
    answer: 0,
    explanation:
      "Without a clear stop condition (task complete, max iterations, budget exhausted, or an explicit signal), an agent can spin in unproductive loops. Production agents need guardrails like maximum iterations or a budget so they fail gracefully instead of running forever.",
  },
  {
    id: "agentic-07",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "When are independent subtasks best handled by parallelization rather than a sequential chain?",
    options: [
      "When subtasks don't depend on each other's output and can be run concurrently, then aggregated",
      "Whenever there is more than one subtask, regardless of dependencies",
      "Only when each subtask requires a different model",
      "Never; chaining is always safer than parallelization",
    ],
    answer: 0,
    explanation:
      "Parallelization (sectioning) fits when subtasks are independent and can run concurrently for speed, with results aggregated at the end. If a later step needs an earlier step's output, you need a sequential chain instead.",
  },
  {
    id: "agentic-08",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which scenario best matches the routing workflow pattern?",
    options: [
      "Classify an incoming request, then send it to a specialized prompt or path tuned for that category",
      "Run the same prompt three times and take a majority vote",
      "Break one task into independent slices and run them at once",
      "Have a model critique and refine its own output repeatedly",
    ],
    answer: 0,
    explanation:
      "Routing classifies an input and directs it to a downstream path optimized for that category (for example, routing easy questions to a smaller model and hard ones to a larger one). Voting, sectioning, and evaluator-optimizer are different patterns.",
  },
  {
    id: "agentic-09",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "In an evaluator-optimizer loop, what role does the second LLM call play?",
    options: [
      "It evaluates the generator's output against criteria and provides feedback for the next iteration",
      "It generates the first draft while the first call evaluates it",
      "It routes the request to a specialized worker",
      "It runs in parallel and is averaged with the generator",
    ],
    answer: 0,
    explanation:
      "Evaluator-optimizer pairs a generator with an evaluator that scores the output and gives feedback; the generator revises, and the loop repeats until the evaluator is satisfied. It works best when you have clear evaluation criteria and iterative refinement adds measurable value.",
  },
  {
    id: "agentic-10",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "What is prompt chaining?",
    options: [
      "Decomposing a task into a fixed sequence of steps where each LLM call's output feeds the next",
      "Calling many tools simultaneously in one turn",
      "Letting the model decide the order of steps at runtime",
      "Caching a prompt so it can be reused cheaply",
    ],
    answer: 0,
    explanation:
      "Prompt chaining splits a task into a fixed series of steps, each handling the previous step's output, sometimes with programmatic gates between them. It trades latency for higher accuracy by making each call simpler.",
  },
  {
    id: "agentic-11",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "A multi-agent research system spawns subagents to investigate different angles. What should each subagent return to the lead agent?",
    options: [
      "A concise, synthesized summary of its findings rather than its full raw transcript",
      "Its entire context window verbatim, including every tool result",
      "Only a yes/no answer with no supporting detail",
      "A request for the lead agent to redo the work",
    ],
    answer: 0,
    explanation:
      "Subagents should condense their work into focused summaries before handing back, so the lead agent's context stays clean and it can synthesize across subagents. Dumping full transcripts would defeat the context-isolation benefit and bloat the orchestrator.",
  },
  {
    id: "agentic-12",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which is the strongest reason to add a human-in-the-loop checkpoint to an agentic workflow?",
    options: [
      "An action is high-stakes or hard to reverse, so confirmation reduces the cost of an error",
      "The model is always wrong and needs constant supervision",
      "Human review makes the agent run faster",
      "It eliminates the need to handle tool errors",
    ],
    answer: 0,
    explanation:
      "Checkpoints are most valuable before irreversible or high-impact actions (sending money, deleting data, emailing customers). They cap the downside of mistakes. They are not about speed, and they don't replace robust error handling.",
  },
  {
    id: "agentic-13",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Anthropic emphasizes the 'agent-computer interface' (ACI). What does this mean for agent reliability?",
    options: [
      "Investing in clear tool definitions and ergonomics for the model is as important as the prompt itself",
      "Agents should only ever interact through a graphical UI",
      "The model should write its own tools at runtime",
      "Tools should hide all of their parameters from the model",
    ],
    answer: 0,
    explanation:
      "Just as humans rely on good UIs, agents rely on good tool interfaces. Anthropic recommends spending real effort on tool names, descriptions, formats, and examples, because poorly designed tools cause far more agent failures than a slightly weaker prompt.",
  },
  {
    id: "agentic-14",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "What is a primary cost tradeoff of multi-agent systems compared to a single agent?",
    options: [
      "They typically consume substantially more tokens because work is duplicated across contexts",
      "They always cost less because each agent is smaller",
      "They remove the need for any orchestration logic",
      "They cannot use tools",
    ],
    answer: 0,
    explanation:
      "Multi-agent systems spread work across multiple context windows and often re-establish context, so they can burn many times the tokens of a single agent. The throughput and quality gains must justify that cost; for many tasks a single agent is the better default.",
  },
  {
    id: "agentic-15",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which design principle most directly improves a subagent's effectiveness?",
    options: [
      "Give it a clear, narrow objective and only the tools it needs",
      "Give it every tool in the system so it never lacks an option",
      "Leave its objective vague so it can be creative",
      "Forbid it from returning until it has tried all tools",
    ],
    answer: 0,
    explanation:
      "Scoping a subagent to a single clear objective with a minimal, relevant tool set keeps it focused and reduces error surface. Overloading it with irrelevant tools and ambiguous goals degrades performance.",
  },
  {
    id: "agentic-16",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "An agent's tool results include text fetched from an external web page. What reliability risk must you guard against?",
    options: [
      "Prompt injection: malicious instructions embedded in the fetched content hijacking the agent",
      "The model running out of tools to call",
      "Parallel tool use being automatically enabled",
      "The context cache expiring after 5 minutes",
    ],
    answer: 0,
    explanation:
      "Untrusted content returned by tools can contain instructions that try to redirect the agent (prompt injection). Mitigations include treating tool output as data not instructions, sandboxing, least-privilege tools, and human checkpoints before sensitive actions.",
  },
  {
    id: "agentic-17",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Why is it valuable to give an agent a way to verify its own work (e.g. running tests or re-reading output)?",
    options: [
      "Verification lets the agent catch and correct its own errors before finishing, raising reliability",
      "Verification guarantees the agent will never make a mistake",
      "Verification removes the need for any stop condition",
      "Verification is only useful for single-step tasks",
    ],
    answer: 0,
    explanation:
      "A feedback signal the agent can check (test results, a linter, a validator, re-reading the diff) closes the loop so it can self-correct. This is one of the highest-leverage additions to an agent, though it reduces rather than eliminates errors.",
  },
  {
    id: "agentic-18",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "Anthropic describes the 'augmented LLM' as the basic building block of agentic systems. What does it consist of?",
    options: [
      "An LLM enhanced with retrieval, tools, and memory",
      "Two LLMs that critique each other",
      "An LLM with the temperature set to zero",
      "A fine-tuned model with no external access",
    ],
    answer: 0,
    explanation:
      "The augmented LLM is a model equipped with augmentations like retrieval, tools, and memory. Workflows and agents are built by composing these augmented building blocks; getting the augmentations right is foundational.",
  },
  {
    id: "agentic-19",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "For transient failures (e.g. a temporarily unavailable API), which recovery strategy is most appropriate inside an agent?",
    options: [
      "Retry with exponential backoff, up to a sensible limit",
      "Retry immediately and indefinitely with no delay",
      "Abort the whole task on the first failure",
      "Ignore the failure and fabricate a result",
    ],
    answer: 0,
    explanation:
      "Transient errors are best handled with bounded retries and exponential backoff to avoid hammering a struggling service. Immediate infinite retries can cause thundering-herd problems, and fabricating results destroys reliability.",
  },
  {
    id: "agentic-20",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "A long-horizon task will exceed a single context window. Which approach best preserves continuity across the work?",
    options: [
      "Use external memory and checkpointing: persist progress and reload relevant state as needed",
      "Set temperature to 0 so the model never forgets",
      "Disable tool use to save context space",
      "Run the entire task in one giant prompt regardless of size",
    ],
    answer: 0,
    explanation:
      "For tasks longer than the context window, persist state to external memory (files, a database, a scratchpad) and reload only what's relevant. Checkpointing lets the agent resume and avoids losing earlier progress when context is compacted.",
  },
  {
    id: "agentic-21",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which statement best captures when to add complexity (e.g. multi-agent orchestration) to a system?",
    options: [
      "Only when simpler solutions fall short; start simple and add complexity if measured results justify it",
      "Always, because more agents always produce better answers",
      "Whenever the task involves any tool call",
      "Never; multi-agent systems are never appropriate",
    ],
    answer: 0,
    explanation:
      "Anthropic's recurring advice is to start with the simplest approach and only add complexity when it demonstrably improves outcomes. Multi-agent orchestration adds cost, latency, and failure modes that must be justified by results.",
  },
  {
    id: "agentic-22",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "In a parallelized 'voting' pattern, why might you run the same task multiple times?",
    options: [
      "To get diverse outputs and aggregate them (e.g. majority vote) for higher confidence",
      "To reduce the total token cost of the task",
      "To force the model to use every available tool",
      "Because a single run can never produce a valid answer",
    ],
    answer: 0,
    explanation:
      "Voting runs the same task several times (often with varied prompts or sampling) and aggregates results to raise confidence or catch errors, useful for things like code review or content moderation. It increases cost in exchange for reliability.",
  },
  {
    id: "agentic-23",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "You're designing the lead agent's prompt in a multi-agent system. What guidance most improves how it delegates?",
    options: [
      "Tell it how to decompose tasks, how many subagents to spawn for a given complexity, and what each should focus on",
      "Tell it to spawn as many subagents as technically possible every time",
      "Forbid it from describing the objective to subagents",
      "Require it to do all work itself and never delegate",
    ],
    answer: 0,
    explanation:
      "Effective orchestrators need explicit guidance on scaling effort to task complexity: how to split work, roughly how many subagents to use, and clear objectives per subagent. Anthropic found that without this, lead agents over- or under-spawn and subagents duplicate work.",
  },
  {
    id: "agentic-24",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "What is the main benefit of observability (detailed logging/tracing) in an agentic system?",
    options: [
      "It lets you see the agent's decision path and tool calls so you can debug failures and improve prompts",
      "It guarantees the agent never makes a mistake",
      "It replaces the need for a stop condition",
      "It reduces the model's token usage",
    ],
    answer: 0,
    explanation:
      "Because agents make many runtime decisions, you need traces of their reasoning, tool calls, and results to understand and fix failures. Observability is essential to iterating on prompts and tool design in production.",
  },
  {
    id: "agentic-25",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Two parallel subagents are assigned overlapping objectives. What problem is most likely?",
    options: [
      "Duplicated work and conflicting or redundant results that the orchestrator must reconcile",
      "The model refusing to use tools",
      "Automatic context caching being disabled",
      "The exam timer expiring early",
    ],
    answer: 0,
    explanation:
      "Poorly partitioned objectives cause subagents to duplicate effort and return overlapping or conflicting findings, wasting tokens and complicating synthesis. Clear, non-overlapping task boundaries are key to effective parallel delegation.",
  },
  {
    id: "agentic-26",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "Which task is the BEST candidate for a fully autonomous agent rather than a fixed workflow?",
    options: [
      "An open-ended task where the number and order of steps can't be predicted in advance",
      "Converting a CSV file to JSON with a known schema",
      "Sending the same templated email to a list",
      "Summarizing a single document into three bullets",
    ],
    answer: 0,
    explanation:
      "Autonomous agents shine on open-ended problems where you can't hardcode the path and the model must decide steps dynamically. Predictable, well-defined transformations are better and more cheaply served by deterministic code or simple workflows.",
  },
  {
    id: "agentic-27",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "Which combination best describes a circuit-breaker style guardrail in an agent?",
    options: [
      "Stop attempting an action after repeated failures and surface the problem instead of retrying forever",
      "Retry the failing action with no upper bound",
      "Disable all tools after the first successful call",
      "Always escalate every action to a human",
    ],
    answer: 0,
    explanation:
      "A circuit breaker trips after repeated failures, halting further attempts and surfacing the issue so the system fails fast and gracefully rather than looping. It complements retries-with-backoff by capping total effort against a broken dependency.",
  },
  {
    id: "agentic-28",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Why does Anthropic recommend matching the model to the task within a routing workflow (e.g. small model for easy inputs, large for hard)?",
    options: [
      "It optimizes cost and latency without sacrificing quality where the bigger model isn't needed",
      "Smaller models are always more accurate",
      "It is required for tool use to function",
      "It removes the need to classify inputs",
    ],
    answer: 0,
    explanation:
      "Routing lets you spend the expensive, slow model only where it's warranted, sending easy inputs to a cheaper, faster model. This optimizes the cost/quality/latency tradeoff across a workload.",
  },
  {
    id: "agentic-29",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "An agent must perform an action that may be retried after a network timeout. What property makes retries safe?",
    options: [
      "Idempotency: performing the action more than once has the same effect as performing it once",
      "Statelessness of the model",
      "A higher temperature setting",
      "Disabling parallel tool use",
    ],
    answer: 0,
    explanation:
      "If an action is idempotent, a retry after an ambiguous failure (where you don't know if the first attempt succeeded) won't cause duplicate side effects. Designing tools and APIs to be idempotent is key to safe retry logic.",
  },
  {
    id: "agentic-30",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "In a generator/evaluator loop, the evaluator keeps approving low-quality output. What is the most likely root cause?",
    options: [
      "The evaluator's criteria are too vague or weak to discriminate quality",
      "The generator is using too few tokens",
      "Prompt caching is disabled",
      "The context window is too large",
    ],
    answer: 0,
    explanation:
      "An evaluator is only as good as its criteria. If standards are vague, it rubber-stamps weak output and the loop converges on mediocrity. Effective evaluator-optimizer loops need clear, specific, measurable acceptance criteria.",
  },
  {
    id: "agentic-31",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "What distinguishes a workflow from an agent in Anthropic's framework?",
    options: [
      "Workflows follow predefined code paths; agents dynamically direct their own processes and tool use",
      "Workflows use tools; agents never use tools",
      "Workflows require multiple models; agents require exactly one",
      "There is no meaningful difference",
    ],
    answer: 0,
    explanation:
      "Anthropic defines workflows as systems where LLMs and tools are orchestrated through predefined code paths, and agents as systems where the LLM dynamically directs its own process and tool usage. The distinction drives when to choose each.",
  },
  {
    id: "agentic-32",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which is a sound guardrail to bound an agent's resource usage?",
    options: [
      "Set a maximum number of loop iterations and/or a token budget after which it must stop",
      "Remove all stop conditions to let it finish naturally",
      "Allow unlimited subagent spawning",
      "Disable logging to save tokens",
    ],
    answer: 0,
    explanation:
      "Hard limits on iterations and token/cost budget prevent runaway agents. When a limit is hit, the agent should stop and report its partial progress rather than continuing blindly.",
  },
  {
    id: "agentic-33",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "A subtask is genuinely independent and benefits from a fresh, uncluttered context. Which technique fits best?",
    options: [
      "Delegate it to a subagent with its own context window",
      "Append it to the orchestrator's existing context",
      "Run it with a lower temperature in the same turn",
      "Cache the orchestrator's prompt and reuse it",
    ],
    answer: 0,
    explanation:
      "Delegating to a subagent gives the subtask a clean context window dedicated to that work, avoiding interference from the orchestrator's accumulated context and letting it return a focused result.",
  },
  {
    id: "agentic-34",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "When synthesizing results from several subagents, the orchestrator should primarily:",
    options: [
      "Reconcile, deduplicate, and integrate their summaries into a coherent final answer",
      "Concatenate their raw outputs verbatim with no integration",
      "Pick the longest subagent response and discard the rest",
      "Re-run all subtasks itself to double-check",
    ],
    answer: 0,
    explanation:
      "The orchestrator's synthesis step adds value by reconciling overlaps, resolving conflicts, and weaving subagent findings into one coherent result. Simply pasting raw outputs together pushes the integration burden onto the user.",
  },
  {
    id: "agentic-35",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which is an example of a programmatic 'gate' between steps in a prompt-chaining workflow?",
    options: [
      "A code check that validates step one's output meets a schema before step two runs",
      "A second model that votes on the answer",
      "A subagent that explores in parallel",
      "A cache breakpoint inserted into the system prompt",
    ],
    answer: 0,
    explanation:
      "Prompt chains can include programmatic gates: deterministic checks between steps that validate intermediate output (e.g. schema or format validation) before proceeding. Gates catch errors early and keep the chain on track.",
  },
  {
    id: "agentic-36",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "An agent should escalate to a human when:",
    options: [
      "It hits low confidence, repeated failures, or an action exceeding its authorized scope",
      "It successfully completes the very first tool call",
      "Any tool returns a result longer than one line",
      "It has used more than one model in the workflow",
    ],
    answer: 0,
    explanation:
      "Good escalation triggers include low confidence, repeated failure to make progress, or encountering an action outside the agent's allowed scope or risk tolerance. These keep humans in the loop exactly where automated judgment is weakest.",
  },
  {
    id: "agentic-37",
    domain: "agentic",
    difficulty: "easy",
    prompt:
      "What is the safest default mindset when deciding whether to build an agent at all?",
    options: [
      "Find the simplest solution that works and only increase autonomy if needed",
      "Always build the most autonomous agent possible",
      "Never use tools to avoid complexity",
      "Build a multi-agent system for every problem",
    ],
    answer: 0,
    explanation:
      "Anthropic recommends optimizing for the simplest solution first, increasing autonomy and complexity only when simpler designs fall short. Many problems need just a single well-augmented LLM call, not an agent.",
  },
  {
    id: "agentic-38",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "Why can over-decomposing a task into too many tiny subtasks hurt an agentic system?",
    options: [
      "It adds coordination overhead, token cost, and latency that can outweigh the benefit of decomposition",
      "It makes each subtask impossible to complete",
      "It disables the model's ability to use tools",
      "It always improves accuracy regardless of cost",
    ],
    answer: 0,
    explanation:
      "Decomposition has diminishing returns: too many micro-subtasks multiply orchestration overhead, handoffs, and tokens while adding little quality. The right granularity balances clarity of each step against coordination cost.",
  },
  {
    id: "agentic-39",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which best describes 'reflection' as an agent technique?",
    options: [
      "The agent reviews its own prior output or plan and revises it before continuing",
      "The agent mirrors the user's exact words back to them",
      "The agent copies another agent's context window",
      "The agent caches its system prompt for reuse",
    ],
    answer: 0,
    explanation:
      "Reflection has the model critique its own output or plan and improve it, a lightweight form of the evaluator-optimizer idea applied within a single agent. It can catch mistakes before they propagate.",
  },
  {
    id: "agentic-40",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "A coding agent has access to a test suite. How should it use that signal?",
    options: [
      "Run the tests, read failures, and iterate until they pass, using them as ground-truth verification",
      "Ignore the tests and rely solely on its own judgment",
      "Delete failing tests so the suite passes",
      "Run tests once and never look at the output",
    ],
    answer: 0,
    explanation:
      "Tests are a high-quality, objective feedback signal. A coding agent should run them, parse failures, and iterate until green, treating them as the verification step of its loop. (It must not 'fix' tests by deleting or weakening them.)",
  },
  {
    id: "agentic-41",
    domain: "agentic",
    difficulty: "hard",
    prompt:
      "In production, an agent occasionally takes a wildly wrong path early and never recovers. Which intervention most directly addresses this?",
    options: [
      "Add verification/checkpoints and the ability to backtrack or replan when progress stalls",
      "Increase the temperature so it explores more",
      "Remove all tools from the agent",
      "Force it to answer in a single turn",
    ],
    answer: 0,
    explanation:
      "Early divergence is best mitigated by verification steps that detect lack of progress plus the ability to replan or backtrack. Raising temperature would increase, not reduce, erratic divergence.",
  },
  {
    id: "agentic-42",
    domain: "agentic",
    difficulty: "medium",
    prompt:
      "Which statement about latency is true for prompt-chaining workflows?",
    options: [
      "They typically increase total latency because steps run sequentially, traded for higher per-step accuracy",
      "They always reduce latency compared to a single call",
      "They have identical latency to parallelization",
      "Latency is irrelevant because chains run instantly",
    ],
    answer: 0,
    explanation:
      "Because each step waits on the previous one, chaining adds latency. The payoff is that breaking a hard task into simpler, gated steps tends to improve accuracy. When subtasks are independent, parallelization recovers some of that latency.",
  },
];
