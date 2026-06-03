import type { Question } from "../types";

export const contextQuestions: Question[] = [
  {
    id: "context-01",
    domain: "context",
    difficulty: "easy",
    prompt:
      "What is the standard context window size for current Claude models, with a larger beta available on Sonnet?",
    options: [
      "200K tokens standard, with a 1M-token context window available in beta",
      "8K tokens with no larger option",
      "Unlimited tokens",
      "32K tokens fixed",
    ],
    answer: 0,
    explanation:
      "Claude models offer a 200K-token context window as standard, and Claude Sonnet offers a 1M-token context window in beta for very large inputs. Knowing the limit is essential for budgeting what you can fit in a single request.",
  },
  {
    id: "context-02",
    domain: "context",
    difficulty: "medium",
    prompt:
      "How do you mark a prompt-caching breakpoint in the Messages API?",
    options: [
      'Add cache_control: { "type": "ephemeral" } to a content block',
      "Set a top-level cache: true flag",
      "Append '#cache' to the system prompt",
      "Use the stop_sequences parameter",
    ],
    answer: 0,
    explanation:
      "Prompt caching is enabled by attaching cache_control with type 'ephemeral' to the content block at which you want the cache prefix to end. Everything up to that breakpoint becomes cacheable for reuse.",
  },
  {
    id: "context-03",
    domain: "context",
    difficulty: "hard",
    prompt:
      "Roughly how much cheaper is reading from the prompt cache compared to processing those tokens fresh?",
    options: [
      "Cache reads cost about 10% of the base input token price",
      "Cache reads cost the same as normal input",
      "Cache reads are more expensive than normal input",
      "Cache reads are always free",
    ],
    answer: 0,
    explanation:
      "Cache reads (hits) are billed at roughly 10% of base input token cost. Cache writes cost more than base input (about 1.25x for the 5-minute TTL, 2x for the 1-hour TTL), so caching pays off when a cached prefix is reused enough to amortize the write.",
  },
  {
    id: "context-04",
    domain: "context",
    difficulty: "hard",
    prompt:
      "What is the default time-to-live (TTL) of an ephemeral prompt cache entry, and what extends it?",
    options: [
      "5 minutes, refreshed each time the cached prefix is used (a longer 1-hour TTL is also available)",
      "24 hours, fixed and non-refreshable",
      "1 second",
      "It never expires",
    ],
    answer: 0,
    explanation:
      "The default cache TTL is 5 minutes and resets on each cache hit, so frequently-used prefixes stay warm. A 1-hour TTL option exists for longer-lived caching at a higher write cost.",
  },
  {
    id: "context-05",
    domain: "context",
    difficulty: "hard",
    prompt:
      "To benefit from prompt caching, how should you ORDER static vs dynamic content in your prompt?",
    options: [
      "Put stable content (system prompt, tool definitions, large documents) first and place changing content after the cache breakpoint",
      "Put the most frequently changing content first",
      "Randomize the order each request",
      "Order does not matter for caching",
    ],
    answer: 0,
    explanation:
      "Caching matches an exact prefix, so stable content must come first to keep the cached prefix identical across requests. Variable content (the latest user turn) goes after the breakpoint. Reordering or changing earlier content invalidates the cache.",
  },
  {
    id: "context-06",
    domain: "context",
    difficulty: "medium",
    prompt:
      "What is a primary reason to use a RAG (retrieval-augmented generation) architecture instead of stuffing an entire knowledge base into the prompt?",
    options: [
      "The knowledge base is far larger than the context window, so you retrieve only the most relevant chunks per query",
      "RAG removes the need for any model",
      "RAG guarantees the model never hallucinates",
      "RAG eliminates token costs",
    ],
    answer: 0,
    explanation:
      "RAG fetches just the relevant passages for a given query and injects them into context, which is necessary when the corpus dwarfs the context window. It also keeps context focused and cheaper than including everything, though it doesn't fully eliminate hallucination.",
  },
  {
    id: "context-07",
    domain: "context",
    difficulty: "medium",
    prompt:
      "Which workload is the Message Batches API designed for?",
    options: [
      "Large volumes of asynchronous requests that don't need an immediate response, at reduced cost",
      "Ultra-low-latency interactive chat",
      "Streaming a single response token by token",
      "Real-time tool calling",
    ],
    answer: 0,
    explanation:
      "The Message Batches API processes large numbers of requests asynchronously (results typically within 24 hours, often sooner) at a significant discount (around 50%). It suits bulk jobs like classification or evaluation, not interactive, latency-sensitive use.",
  },
  {
    id: "context-08",
    domain: "context",
    difficulty: "medium",
    prompt:
      "What problem does context compaction (summarizing earlier conversation) solve in a long-running agent?",
    options: [
      "It frees space in the context window by condensing old turns while preserving key information",
      "It increases the model's maximum context size",
      "It disables tool use to save tokens",
      "It permanently deletes the conversation with no record",
    ],
    answer: 0,
    explanation:
      "Compaction summarizes earlier, less-relevant context so the conversation can continue within the fixed window without losing the essential thread. It trades some fidelity of old details for room to keep working on long tasks.",
  },
  {
    id: "context-09",
    domain: "context",
    difficulty: "medium",
    prompt:
      "What does Anthropic's Citations feature provide?",
    options: [
      "Responses grounded in supplied source documents with references back to the specific source locations",
      "A bibliography generator unrelated to the model's answer",
      "Automatic web search",
      "A way to cache documents",
    ],
    answer: 0,
    explanation:
      "Citations lets you provide source documents and have Claude produce answers with precise references to the passages it used. This improves verifiability and trust, and is more reliable than asking the model to cite in free text.",
  },
  {
    id: "context-10",
    domain: "context",
    difficulty: "easy",
    prompt:
      "How can you find out how many tokens a request will consume before sending it for completion?",
    options: [
      "Use the token counting endpoint to count tokens for the messages/system/tools",
      "There is no way to know until after billing",
      "Multiply the character count by exactly 1",
      "Tokens cannot be counted for Claude",
    ],
    answer: 0,
    explanation:
      "Anthropic provides a token counting endpoint that returns the input token count for a given set of messages, system prompt, and tools, letting you budget against the context window and estimate cost before making the actual call.",
  },
  {
    id: "context-11",
    domain: "context",
    difficulty: "hard",
    prompt:
      "What is the minimum cacheable prompt length for prompt caching on Claude Sonnet/Opus?",
    options: [
      "1024 tokens (some models such as Haiku 4.5 require more, around 4096)",
      "10 tokens",
      "There is no minimum",
      "100,000 tokens",
    ],
    answer: 0,
    explanation:
      "Prompt caching has a minimum cacheable prefix length that varies by model: about 1024 tokens for headline Sonnet and Opus models (such as Sonnet 4.6 and Opus 4.8), and around 4096 for the current Haiku (4.5) and some Opus 4.x models (the retired Haiku 3.5 used 2048). Prefixes shorter than the minimum won't be cached, so caching benefits substantial, stable content like long system prompts or documents.",
  },
  {
    id: "context-12",
    domain: "context",
    difficulty: "medium",
    prompt:
      "An interactive app feels slow because users wait for the full response. Which technique most improves perceived latency?",
    options: [
      "Stream the response so tokens appear as they are generated",
      "Increase max_tokens to a huge value",
      "Disable the system prompt",
      "Raise the temperature",
    ],
    answer: 0,
    explanation:
      "Streaming delivers tokens incrementally, so users see output immediately rather than waiting for completion. It dramatically improves perceived responsiveness even when total generation time is unchanged.",
  },
  {
    id: "context-13",
    domain: "context",
    difficulty: "hard",
    prompt:
      "How many cache breakpoints can you define in a single prompt with prompt caching?",
    options: [
      "Up to 4",
      "Exactly 1",
      "Unlimited",
      "Up to 100",
    ],
    answer: 0,
    explanation:
      "You can set up to 4 cache breakpoints in a prompt, letting you cache multiple stable segments (e.g. tools, then system prompt, then a large document) independently. The system caches the longest matching prefix available.",
  },
  {
    id: "context-14",
    domain: "context",
    difficulty: "medium",
    prompt:
      "What is 'context rot' (or context degradation) in long conversations?",
    options: [
      "As context grows very large, the model's ability to reliably use information buried in it can degrade",
      "The context window physically shrinks over time",
      "Tokens decay and are deleted automatically",
      "The cache expires after one request",
    ],
    answer: 0,
    explanation:
      "Even within a large window, packing in excessive or low-relevance content can hurt the model's ability to find and use the important parts. Keeping context focused (via retrieval, compaction, and pruning) maintains reliability, rather than maximizing how much you cram in.",
  },
  {
    id: "context-15",
    domain: "context",
    difficulty: "medium",
    prompt:
      "Why is prompt caching especially valuable for an agent that reuses the same large system prompt and tool definitions across many turns?",
    options: [
      "The stable prefix is written once and then read cheaply on subsequent turns, cutting cost and latency",
      "It increases the temperature automatically",
      "It removes the need for tools",
      "It expands the context window to 1M tokens",
    ],
    answer: 0,
    explanation:
      "Agents repeatedly send the same system prompt and tool schemas. Caching that stable prefix means you pay the higher write cost once and then enjoy cheap, fast cache reads on every following turn within the TTL, a major optimization.",
  },
  {
    id: "context-16",
    domain: "context",
    difficulty: "easy",
    prompt:
      "Which practice helps you stay within token budget on a request with a large document?",
    options: [
      "Trim or pre-summarize the document and include only the portions relevant to the task",
      "Always send the entire document plus the full conversation history",
      "Set max_tokens to the maximum regardless of need",
      "Duplicate the document to be safe",
    ],
    answer: 0,
    explanation:
      "Including only relevant content (via trimming, chunking, or pre-summarization) keeps you under the context limit and reduces cost. Sending everything indiscriminately wastes tokens and can dilute the model's focus.",
  },
  {
    id: "context-17",
    domain: "context",
    difficulty: "hard",
    prompt:
      "A change to your system prompt suddenly eliminated all cache hits. What most likely happened?",
    options: [
      "Editing content before the cache breakpoint invalidated the cached prefix because caching requires an exact prefix match",
      "The cache TTL increased to 1 hour",
      "Streaming was disabled",
      "The model switched to a smaller context window",
    ],
    answer: 0,
    explanation:
      "Prompt caching keys on an exact prefix match. Any change to content at or before a breakpoint changes the prefix and forces a fresh cache write. Keep cached segments stable and place edits after the breakpoint to preserve hits.",
  },
  {
    id: "context-18",
    domain: "context",
    difficulty: "medium",
    prompt:
      "To gracefully handle hitting a rate limit (HTTP 429), what should a client do?",
    options: [
      "Back off and retry after a delay, ideally honoring the Retry-After header with exponential backoff",
      "Immediately retry in a tight loop with no delay",
      "Switch to a larger context window",
      "Lower the temperature",
    ],
    answer: 0,
    explanation:
      "On a 429, clients should retry with exponential backoff and respect any Retry-After hint rather than hammering the API. This keeps the application reliable under load and avoids compounding the limit.",
  },
  {
    id: "context-19",
    domain: "context",
    difficulty: "medium",
    prompt:
      "For a one-time bulk job scoring 50,000 transcripts overnight, which approach is most cost-effective?",
    options: [
      "Submit them through the Message Batches API for the asynchronous discount",
      "Send them one at a time through the interactive endpoint at peak hours",
      "Put all 50,000 in a single prompt",
      "Use the 1M context beta for each request individually",
    ],
    answer: 0,
    explanation:
      "Bulk, latency-tolerant workloads are exactly what the Batches API is for: asynchronous processing at roughly half the cost. Driving them through the synchronous endpoint is more expensive and slower to coordinate at that scale.",
  },
  {
    id: "context-20",
    domain: "context",
    difficulty: "hard",
    prompt:
      "Which statement about combining the 1M-token context with cost is most accurate?",
    options: [
      "A larger window lets you include more, but you still pay per token, so relevance-focused context plus caching usually beats simply maxing out the window",
      "Using the 1M window is always free",
      "The 1M window removes per-token billing",
      "Larger context always improves accuracy regardless of relevance",
    ],
    answer: 0,
    explanation:
      "A bigger window is a tool, not a free pass: you still pay for every token, and stuffing in low-relevance content can both cost more and degrade quality (context rot). Targeted retrieval and caching typically deliver better cost and reliability.",
  },
  {
    id: "context-21",
    domain: "context",
    difficulty: "medium",
    prompt:
      "What is a sound reliability pattern for an application that depends on the model returning valid JSON?",
    options: [
      "Validate the output against the schema and retry or repair on failure, ideally forcing structure via tool use upfront",
      "Assume the JSON is always valid and never check",
      "Parse the JSON only in production, never in testing",
      "Raise the temperature to encourage variety",
    ],
    answer: 0,
    explanation:
      "Defensive handling means validating structured output and having a retry/repair path, while preferring tool use to enforce schema validity at generation time. Combining prevention (forced tools) with validation makes the pipeline robust.",
  },
  {
    id: "context-22",
    domain: "context",
    difficulty: "medium",
    prompt:
      "When designing a long-lived agent, why persist important state to an external store rather than relying solely on the context window?",
    options: [
      "The context window is finite and gets compacted; external memory preserves state the agent can reload as needed",
      "External stores increase the context window size",
      "It is impossible to read from external stores",
      "Context windows never lose information",
    ],
    answer: 0,
    explanation:
      "Because the window is bounded and compaction can drop detail, durable external memory (files, a database, a vector store) lets an agent record and later retrieve state reliably across a long task or multiple sessions.",
  },
  {
    id: "context-23",
    domain: "context",
    difficulty: "hard",
    prompt:
      "You cache a large document but each request also appends a short, unique user question. Where should the cache breakpoint go?",
    options: [
      "After the static document (and system prompt/tools), before the variable user question",
      "After the user question so it gets cached too",
      "Before the system prompt",
      "Caching cannot be used when any part of the prompt changes",
    ],
    answer: 0,
    explanation:
      "Place the breakpoint at the end of the stable region (tools, system prompt, document) and keep the changing question after it. The large stable prefix is cached and reused; only the small unique suffix is processed fresh each time.",
  },
];
