import type { Question } from "../types";

export const promptQuestions: Question[] = [
  {
    id: "prompt-01",
    domain: "prompt",
    difficulty: "easy",
    prompt:
      "What is the recommended place to give Claude a persona or role (e.g. 'You are a senior security engineer')?",
    options: [
      "The system prompt",
      "A tool description",
      "The stop_sequences parameter",
      "The model name",
    ],
    answer: 0,
    explanation:
      "Role prompting belongs in the system parameter. Setting a role in the system prompt is one of the most effective ways to steer tone, expertise, and behavior across the whole conversation.",
  },
  {
    id: "prompt-02",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is 'prefilling' the assistant turn, and what is it used for?",
    options: [
      "Starting the assistant's response with text you provide, to steer format or skip preambles",
      "Sending two system prompts at once",
      "Caching the user's message",
      "Increasing the temperature mid-response",
    ],
    answer: 0,
    explanation:
      "Prefilling puts initial tokens in the assistant turn so Claude continues from them: historically a way to enforce output format, skip pleasantries, or keep it in character. Important currency note: starting with the Claude 4.6 generation (Sonnet 4.6, Opus 4.6 and later), prefilling the assistant turn is no longer supported and returns a 400 error. The supported replacements are Structured Outputs (output_config.format) and strict or forced tool use.",
  },
  {
    id: "prompt-03",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "Why are XML tags like <document> and <instructions> recommended in prompts to Claude?",
    options: [
      "They clearly delimit different parts of the prompt so Claude can parse structure and separate data from instructions",
      "They are required syntax or the API rejects the request",
      "They reduce token cost to zero",
      "They automatically enable tool use",
    ],
    answer: 0,
    explanation:
      "Claude is trained to recognize XML-style tags, so wrapping inputs, examples, and instructions in clear tags helps it parse the prompt's structure and avoid confusing reference data with commands. There is no fixed tag vocabulary; consistency is what matters.",
  },
  {
    id: "prompt-04",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "When you ask Claude to 'think step by step' before answering, what are you primarily trading off?",
    options: [
      "Higher accuracy on complex reasoning in exchange for more output tokens and latency",
      "Lower accuracy for faster responses",
      "The ability to use any tools",
      "The model's context window size",
    ],
    answer: 0,
    explanation:
      "Chain-of-thought prompting improves performance on multi-step reasoning by letting the model work through intermediate steps, but it generates more tokens and adds latency. For simple tasks the extra reasoning isn't worth the cost.",
  },
  {
    id: "prompt-05",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "You need Claude to reason first and THEN output clean JSON. What is a reliable structure?",
    options: [
      "Have it reason inside <thinking> tags, then emit only the JSON afterward (or use a tool to capture it)",
      "Forbid all reasoning so the JSON appears immediately",
      "Set temperature to 1.0 and hope for the best",
      "Put the JSON before the reasoning",
    ],
    answer: 0,
    explanation:
      "Let Claude think in a dedicated section (e.g. <thinking>) and then produce the final JSON separately so reasoning doesn't contaminate the structured output. Even better, force a tool call whose input_schema is the JSON shape, which guarantees valid structure.",
  },
  {
    id: "prompt-06",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is the most reliable way to get strictly-formatted, schema-valid JSON from Claude?",
    options: [
      "Define a tool with the desired JSON Schema as its input_schema and force that tool",
      "Politely ask in plain text and parse whatever comes back",
      "Lower the temperature to 0 and ask for JSON",
      "Use a longer system prompt",
    ],
    answer: 0,
    explanation:
      "Tool use is the most robust path to structured output: define a tool whose input_schema is your target schema and set tool_choice to force it. The model must produce input that conforms to the schema. Anthropic's Structured Outputs feature is the other first-class mechanism: output_config.format constrains the response to a JSON Schema, and strict tool use (strict: true) guarantees schema-valid tool inputs. (Prefilling '{' was an older trick, but assistant prefill returns a 400 error on current Claude models.)",
  },
  {
    id: "prompt-07",
    domain: "prompt",
    difficulty: "easy",
    prompt:
      "Anthropic recommends being 'clear and direct.' Which instruction style is better?",
    options: [
      "Telling Claude exactly what to do, with specific detail and context",
      "Leaving instructions vague so Claude can improvise",
      "Only telling Claude what NOT to do",
      "Using as few words as possible regardless of clarity",
    ],
    answer: 0,
    explanation:
      "Explicit, specific, detailed instructions outperform vague ones. Giving context and motivation ('this will be read aloud, so...') and stating the desired behavior positively (what to do rather than only what to avoid) yields better results.",
  },
  {
    id: "prompt-08",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What does multishot (few-shot) prompting involve, and why does it help?",
    options: [
      "Providing several examples of desired input/output so Claude infers the pattern and format",
      "Sending the same prompt multiple times",
      "Splitting the prompt across multiple system messages",
      "Calling the model with multiple API keys",
    ],
    answer: 0,
    explanation:
      "Multishot prompting includes a handful of representative examples (often wrapped in <example> tags). Examples are one of the strongest ways to convey desired format, tone, and edge-case handling, frequently more effective than describing the rules in prose.",
  },
  {
    id: "prompt-09",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "For a prompt containing a very long document plus a question about it, where should you place each part?",
    options: [
      "Put the long document near the top of the prompt and the question/instructions at the end",
      "Put the question first and the document last, always",
      "Interleave the question throughout the document",
      "Order does not affect quality at all",
    ],
    answer: 0,
    explanation:
      "For long-context prompts, Anthropic recommends placing longform data near the top and the query at the bottom; putting the question after the document can improve response quality. Wrapping multiple documents in XML tags and asking Claude to quote relevant passages further helps.",
  },
  {
    id: "prompt-10",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is the effect of lowering the temperature parameter toward 0?",
    options: [
      "More deterministic, focused outputs with less randomness",
      "More creative and varied outputs",
      "A larger context window",
      "Automatic chain-of-thought reasoning",
    ],
    answer: 0,
    explanation:
      "Lower temperature reduces randomness, producing more deterministic and consistent outputs, which suits classification, extraction, and structured tasks. Higher temperature increases diversity and creativity, useful for brainstorming.",
  },
  {
    id: "prompt-11",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "How does the system prompt differ from a user message?",
    options: [
      "The system prompt sets persistent role, rules, and context for the whole conversation; user messages are the turn-by-turn inputs",
      "They are interchangeable and have identical effects",
      "The system prompt is shown to end users but never to the model",
      "User messages cannot contain instructions",
    ],
    answer: 0,
    explanation:
      "The system prompt establishes durable instructions, persona, and context that apply across the conversation, while user messages carry the specific requests for each turn. Putting global rules in the system prompt keeps them consistently in force.",
  },
  {
    id: "prompt-12",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "On current Claude models (Sonnet 4.6, Opus 4.6 and later) you try to prefill the assistant turn with '```json' to force JSON output. What happens, and what is the supported approach instead?",
    options: [
      "The request returns a 400 error because assistant prefill is no longer supported; use Structured Outputs (output_config.format) or strict/forced tool use instead",
      "It silently forces a JSON code block, with no downside on any model",
      "It doubles the context window but disables tool use",
      "It works only if you also raise the temperature to 1.0",
    ],
    answer: 0,
    explanation:
      "Prefilling the final assistant turn was a format-control trick on older models, but starting with the Claude 4.6 generation (Sonnet 4.6, Opus 4.6 and later) it is no longer supported and the request returns a 400 error. The current first-class mechanisms for reliable structured output are Structured Outputs (output_config.format, which constrains generation to a JSON Schema) and strict or forced tool use. See Anthropic's model migration guide.",
  },
  {
    id: "prompt-13",
    domain: "prompt",
    difficulty: "easy",
    prompt:
      "What do stop_sequences do?",
    options: [
      "Tell the model to stop generating when it produces one of the specified strings",
      "Set the maximum temperature",
      "Define which tools the model may call",
      "Cache the system prompt",
    ],
    answer: 0,
    explanation:
      "stop_sequences are strings that, when generated, cause the model to stop output immediately (the sequence itself is not included). They are useful for delimiting structured output or ending generation at a known marker.",
  },
  {
    id: "prompt-14",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "Which is the BEST way to reduce hallucinated facts when answering from a provided document?",
    options: [
      "Instruct Claude to ground its answer in the document and to quote the relevant passages, and to say when the answer isn't present",
      "Increase the temperature so it considers more options",
      "Remove all instructions and let it answer freely",
      "Ask it to answer from memory instead of the document",
    ],
    answer: 0,
    explanation:
      "Telling Claude to base its answer on the supplied text, extract supporting quotes first, and explicitly say when the document doesn't contain the answer reduces fabrication. Grounding and giving it an 'out' for unknowns are reliable anti-hallucination techniques.",
  },
  {
    id: "prompt-15",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What distinguishes extended thinking from simply asking Claude to 'think step by step' in the prompt?",
    options: [
      "Extended thinking is a model feature with a configurable thinking token budget, separate from the visible answer",
      "They are exactly the same mechanism",
      "Extended thinking disables the context window",
      "Extended thinking requires no model support",
    ],
    answer: 0,
    explanation:
      "Extended thinking is a built-in capability where the model performs internal reasoning with an allocated thinking budget before its final answer. Prompted chain-of-thought just instructs the model in text. Both improve reasoning, but extended thinking is a first-class feature with its own controls.",
  },
  {
    id: "prompt-16",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "You want consistent output formatting across many examples in a few-shot prompt. What should the examples share?",
    options: [
      "The same structure and format you want the real output to follow",
      "Wildly different formats to show flexibility",
      "Only correct answers with no formatting",
      "Random ordering of fields each time",
    ],
    answer: 0,
    explanation:
      "Few-shot examples teach by demonstration, so they should consistently model the exact structure and format you want. Inconsistent examples confuse the pattern and produce inconsistent output.",
  },
  {
    id: "prompt-17",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "A prompt mixes the user's data and your instructions in one unstructured blob, and Claude sometimes follows instructions hidden in the data. What is the best fix?",
    options: [
      "Separate the data from the instructions using clear XML tags and tell Claude to treat tagged content as data only",
      "Increase max_tokens",
      "Lower the temperature to 0",
      "Add more examples of the wrong behavior",
    ],
    answer: 0,
    explanation:
      "Wrapping untrusted data in tags (e.g. <user_data>...</user_data>) and instructing Claude to treat it strictly as content reduces the chance it follows embedded instructions. Clear structural separation of data and instructions is a core defense.",
  },
  {
    id: "prompt-18",
    domain: "prompt",
    difficulty: "easy",
    prompt:
      "Which approach generally improves instruction-following more: telling Claude what to avoid, or telling it what to do?",
    options: [
      "Telling it what to do (positive, specific instructions)",
      "Only listing prohibitions",
      "Using sarcasm",
      "Leaving it ambiguous",
    ],
    answer: 0,
    explanation:
      "Positive, concrete instructions ('respond in two sentences using plain language') outperform negative framing ('don't be verbose'). State the desired behavior directly; add prohibitions only as a supplement when needed.",
  },
  {
    id: "prompt-19",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is a good reason to give Claude context or motivation for a task (e.g. 'this summary will be read by executives')?",
    options: [
      "Context helps Claude tailor tone, depth, and choices to the actual goal",
      "Context is ignored by the model",
      "Context only increases token cost with no benefit",
      "Context forces tool use",
    ],
    answer: 0,
    explanation:
      "Explaining why a task matters and who the audience is lets Claude make better judgment calls about tone, level of detail, and emphasis, much like briefing a capable new teammate.",
  },
  {
    id: "prompt-20",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "When forcing a tool to produce structured output, what should the tool's input_schema represent?",
    options: [
      "The exact JSON Schema of the data structure you want returned",
      "The model's temperature settings",
      "A list of stop sequences",
      "The system prompt text",
    ],
    answer: 0,
    explanation:
      "To get structured output via tools, the tool's input_schema is the JSON Schema describing the fields, types, and required keys you want. Forcing that tool makes Claude populate arguments conforming to the schema, giving you reliable structured data.",
  },
  {
    id: "prompt-21",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "Which technique most directly helps Claude handle a complex task it tends to rush?",
    options: [
      "Break it into explicit steps and ask Claude to complete them in order, optionally thinking before each",
      "Remove all structure from the prompt",
      "Ask for the answer in one word",
      "Set max_tokens to a very small number",
    ],
    answer: 0,
    explanation:
      "Decomposing a complex task into ordered, explicit steps (and allowing reasoning) keeps Claude from skipping work. This mirrors prompt chaining at the single-prompt level and improves thoroughness and accuracy.",
  },
  {
    id: "prompt-22",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is a correct statement about combining prefilling with extended thinking?",
    options: [
      "Prefilling the assistant response is not supported together with extended thinking",
      "Prefilling is required whenever extended thinking is on",
      "Extended thinking only works with prefilled JSON",
      "Prefilling replaces the need for a system prompt",
    ],
    answer: 0,
    explanation:
      "When extended thinking is enabled, you cannot prefill the assistant turn, because the model must begin with its thinking block. More broadly, on current Claude models (Sonnet 4.6, Opus 4.6 and later) assistant prefill is no longer supported at all and returns a 400 error; Structured Outputs and tool use are the current ways to steer output format.",
  },
  {
    id: "prompt-23",
    domain: "prompt",
    difficulty: "easy",
    prompt:
      "Wrapping few-shot examples in <example></example> tags primarily helps because:",
    options: [
      "It clearly separates the examples from the rest of the prompt so Claude recognizes them as demonstrations",
      "It is the only way the API accepts examples",
      "It encrypts the examples",
      "It removes the need for instructions",
    ],
    answer: 0,
    explanation:
      "Tagging examples delineates them from instructions and live input, helping Claude treat them as patterns to imitate. Consistent tagging also makes prompts easier to maintain and extend.",
  },
  {
    id: "prompt-24",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "You want Claude to classify text into one of five labels and nothing else. Which combination is most reliable?",
    options: [
      "Enumerate the allowed labels, give examples, and constrain output to just the label using a forced tool with an enum or Structured Outputs",
      "Ask it to 'classify this' with no label list",
      "Set temperature to 1.0 for variety",
      "Request a long explanation before the label",
    ],
    answer: 0,
    explanation:
      "Reliable classification needs the exact allowed labels, a few examples, and tight output control: a forced tool whose schema has an enum of the valid labels, or Structured Outputs, plus a low temperature. (Prefilling the label worked on legacy models, but assistant prefill returns a 400 error on current Claude models.) This prevents extra prose and out-of-set labels.",
  },
  {
    id: "prompt-25",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "Why might you place instructions AFTER a large block of reference text rather than before it?",
    options: [
      "With long inputs, putting the query/instructions at the end can improve how well Claude follows them",
      "The API discards anything before the instructions",
      "Instructions before text are always ignored",
      "It reduces the token count",
    ],
    answer: 0,
    explanation:
      "For long-context prompts, Anthropic's guidance is to put the bulk data first and the instructions/query last. This ordering tends to yield better adherence to the request when the reference material is large.",
  },
  {
    id: "prompt-26",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "Which is the best description of 'chain-of-thought' relative to output quality?",
    options: [
      "Encouraging the model to reason explicitly before answering, which improves accuracy on tasks requiring multiple steps",
      "A method to compress the context window",
      "A way to disable the model's safety behavior",
      "A caching strategy",
    ],
    answer: 0,
    explanation:
      "Chain-of-thought prompts the model to lay out intermediate reasoning, which materially improves performance on math, logic, and multi-constraint problems. It is unnecessary overhead for trivial lookups.",
  },
  {
    id: "prompt-27",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "On current Claude models, a summarization prompt sometimes returns the summary plus an unwanted chatty preamble ('Sure! Here is...'). What is a clean fix?",
    options: [
      "Instruct it directly (for example in the system prompt) to respond with only the summary and no preamble",
      "Prefill the assistant turn with the first words of the summary",
      "Raise the temperature",
      "Ask for two summaries instead of one",
    ],
    answer: 0,
    explanation:
      "Tell Claude explicitly to return only the summary with no preamble; a clear, direct instruction (often in the system prompt) is the reliable lever, and Structured Outputs can enforce a strict shape. Prefilling the assistant turn used to be the quick trick for this, but assistant prefill returns a 400 error on current Claude models (Sonnet 4.6, Opus 4.6 and later), so it is no longer an option.",
  },
  {
    id: "prompt-28",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is the role of the description field in a tool when you use tools for structured output, from a prompt-engineering standpoint?",
    options: [
      "It tells the model what the tool/structure is for, improving how appropriately it fills the fields",
      "It is purely decorative and never read by the model",
      "It sets the JSON indentation",
      "It controls the model temperature",
    ],
    answer: 0,
    explanation:
      "Even for output-only tools, a clear description (and per-field descriptions in the schema) guides the model toward correct, well-populated values. Tool/field descriptions are part of the prompt the model reasons over.",
  },
  {
    id: "prompt-29",
    domain: "prompt",
    difficulty: "easy",
    prompt:
      "Which is a valid reason to RAISE temperature?",
    options: [
      "You want more diverse, creative variations (e.g. brainstorming names)",
      "You need strictly deterministic extraction",
      "You want to force a single JSON schema",
      "You want the lowest possible latency",
    ],
    answer: 0,
    explanation:
      "Higher temperature increases output diversity and creativity, which is desirable for brainstorming or generating varied options. Deterministic extraction and strict formatting call for low temperature instead.",
  },
  {
    id: "prompt-30",
    domain: "prompt",
    difficulty: "medium",
    prompt:
      "What is the most accurate statement about putting long, static instructions in the system prompt?",
    options: [
      "It keeps them consistently applied across turns and is a good candidate for prompt caching",
      "It prevents the model from ever following them",
      "It is disallowed by the API",
      "It forces the model to ignore user messages",
    ],
    answer: 0,
    explanation:
      "Stable, lengthy instructions fit well in the system prompt: they persist across turns and, because they don't change, they are an excellent target for prompt caching to cut cost and latency on repeated calls.",
  },
  {
    id: "prompt-31",
    domain: "prompt",
    difficulty: "hard",
    prompt:
      "You provide three documents and want Claude to cite which document each claim came from. What prompt structure helps most?",
    options: [
      "Wrap each document in its own tag with an identifier and instruct Claude to reference those identifiers in its answer",
      "Concatenate the documents with no separators",
      "Ask Claude to ignore the documents and answer generally",
      "Set stop_sequences to the document titles",
    ],
    answer: 0,
    explanation:
      "Giving each document a tagged identifier (e.g. <doc id='A'>...) and asking Claude to attribute claims to those ids produces traceable, source-grounded answers. Structure plus an explicit citation instruction is the key.",
  },
];
