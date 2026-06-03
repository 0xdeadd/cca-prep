import type { Question } from "../types";

export const toolsMcpQuestions: Question[] = [
  {
    id: "tools-01",
    domain: "tools-mcp",
    difficulty: "easy",
    prompt:
      "In the Anthropic Messages API, what defines the shape of a tool's accepted arguments?",
    options: [
      "input_schema, a JSON Schema object",
      "A free-text 'arguments' string",
      "The tool_choice parameter",
      "A regular expression",
    ],
    answer: 0,
    explanation:
      "Each tool has a name, a description, and an input_schema expressed as JSON Schema. The schema declares the parameters, their types, and which are required, and the model must produce inputs that conform to it.",
  },
  {
    id: "tools-02",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "When Claude decides to call a tool, what does the API return?",
    options: [
      "A stop_reason of 'tool_use' with one or more tool_use content blocks containing an id, name, and input",
      "Plain text only",
      "A tool_result block you must ignore",
      "An HTTP 400 error",
    ],
    answer: 0,
    explanation:
      "Claude responds with stop_reason 'tool_use' and includes tool_use blocks (each with an id, the tool name, and the input arguments). Your code executes the tool and sends the outcome back as a tool_result referencing that id.",
  },
  {
    id: "tools-03",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "After executing a tool, how do you return the result to Claude?",
    options: [
      "As a user-role message containing a tool_result block whose tool_use_id matches the original tool_use id",
      "As a new system prompt",
      "By setting tool_choice to 'none'",
      "By starting a brand-new conversation",
    ],
    answer: 0,
    explanation:
      "Tool results are sent in a user-role message as a tool_result content block. The tool_use_id must match the id of the tool_use block Claude produced, so the model can correlate the result with its request.",
  },
  {
    id: "tools-04",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "Which tool_choice value forces Claude to use one of the provided tools (but lets it pick which)?",
    options: [
      '{"type": "any"}',
      '{"type": "auto"}',
      '{"type": "none"}',
      '{"type": "tool", "name": "..."}',
    ],
    answer: 0,
    explanation:
      "tool_choice 'any' requires the model to call some tool but leaves the choice to it. 'auto' lets it decide whether to use a tool at all, 'none' forbids tools, and 'tool' with a name forces a specific tool.",
  },
  {
    id: "tools-05",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "How do you signal to Claude that a tool execution FAILED?",
    options: [
      "Return a tool_result block with is_error set to true and an error message in its content",
      "Omit the tool_result entirely",
      "Return an empty string with no flag",
      "Throw an exception inside the API request",
    ],
    answer: 0,
    explanation:
      "Set is_error: true on the tool_result and include a useful error message in the content. This lets Claude understand the failure and decide how to recover (retry, try another approach, or report back).",
  },
  {
    id: "tools-06",
    domain: "tools-mcp",
    difficulty: "easy",
    prompt:
      "What is the single most important factor in getting Claude to use a tool correctly?",
    options: [
      "A clear, detailed tool description explaining what it does, when to use it, and what its parameters mean",
      "Using the shortest possible description",
      "Setting temperature to 0",
      "Naming the tool with random characters",
    ],
    answer: 0,
    explanation:
      "Anthropic emphasizes that thorough tool descriptions matter more than almost anything else. Describe the tool's purpose, when (and when not) to use it, parameter meanings, and return shape. Vague descriptions are the leading cause of tool misuse.",
  },
  {
    id: "tools-07",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "What is parallel tool use?",
    options: [
      "Claude emitting multiple tool_use blocks in a single turn, which you can execute concurrently and return together",
      "Running the same tool on two servers",
      "Calling tools from two different API keys",
      "A deprecated feature that no longer works",
    ],
    answer: 0,
    explanation:
      "Claude can request several independent tool calls in one assistant turn. You execute them (often concurrently) and return all the corresponding tool_result blocks in the next user message. You can disable this with disable_parallel_tool_use if you need one at a time.",
  },
  {
    id: "tools-08",
    domain: "tools-mcp",
    difficulty: "easy",
    prompt:
      "MCP (Model Context Protocol) is best described as:",
    options: [
      "An open standard for connecting AI applications to external tools, data, and prompts",
      "A proprietary Anthropic-only file format",
      "A replacement for JSON",
      "A model fine-tuning technique",
    ],
    answer: 0,
    explanation:
      "MCP is an open protocol (introduced by Anthropic) that standardizes how AI applications connect to external systems, exposing tools, resources, and prompts so any compliant host can use any compliant server.",
  },
  {
    id: "tools-09",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "In MCP's architecture, what is the relationship between clients and servers?",
    options: [
      "A host application runs one or more clients, each maintaining a 1:1 connection to an MCP server",
      "One client connects to all servers through a single shared socket",
      "Servers connect outward to many clients at once",
      "Clients and servers are the same process",
    ],
    answer: 0,
    explanation:
      "The MCP host (e.g. Claude Desktop or Claude Code) instantiates MCP clients, and each client holds a dedicated 1:1 connection to one MCP server. This isolation keeps server capabilities cleanly separated within the host.",
  },
  {
    id: "tools-10",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "MCP defines three core server primitives. Which list is correct?",
    options: [
      "Tools, Resources, and Prompts",
      "Models, Datasets, and Weights",
      "Files, Folders, and Links",
      "Requests, Responses, and Errors",
    ],
    answer: 0,
    explanation:
      "MCP servers expose Tools (model-controlled functions), Resources (application-controlled data/context identified by URI), and Prompts (user-controlled templated workflows). Knowing who controls each primitive is key to designing servers.",
  },
  {
    id: "tools-11",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "Which MCP primitive is 'application-controlled' and represents data/context the host can read (like files or database records)?",
    options: ["Resources", "Tools", "Prompts", "Sampling"],
    answer: 0,
    explanation:
      "Resources are application-controlled context exposed by URIs; the host decides when to read them. Tools are model-controlled (the model decides to invoke them), and Prompts are user-controlled (the user selects them, e.g. as slash commands).",
  },
  {
    id: "tools-12",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "Which MCP primitive is typically surfaced to the USER to invoke, such as a slash command or template?",
    options: ["Prompts", "Resources", "Tools", "Roots"],
    answer: 0,
    explanation:
      "Prompts are user-controlled: they are pre-defined templates or workflows the user explicitly selects. In Claude Code, MCP prompts can appear as slash commands. Tools are chosen by the model, and resources by the application.",
  },
  {
    id: "tools-13",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "Which transport does a LOCAL MCP server typically use?",
    options: [
      "stdio (the server runs as a subprocess communicating over stdin/stdout)",
      "Streamable HTTP",
      "FTP",
      "Raw TCP with no protocol",
    ],
    answer: 0,
    explanation:
      "Local servers use the stdio transport, exchanging JSON-RPC messages over standard input/output as a child process of the host. Remote servers use HTTP-based transports such as Streamable HTTP.",
  },
  {
    id: "tools-14",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "What is the current recommended transport for REMOTE MCP servers, replacing the older HTTP+SSE approach?",
    options: [
      "Streamable HTTP",
      "stdio",
      "WebRTC",
      "SMTP",
    ],
    answer: 0,
    explanation:
      "Streamable HTTP is the modern remote transport for MCP, superseding the earlier HTTP+SSE transport. It supports a single endpoint with optional streaming, simplifying remote server deployment.",
  },
  {
    id: "tools-15",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "MCP messages are encoded using which wire format?",
    options: [
      "JSON-RPC 2.0",
      "GraphQL",
      "Protocol Buffers only",
      "Plain CSV",
    ],
    answer: 0,
    explanation:
      "MCP uses JSON-RPC 2.0 for its request/response and notification messages across all transports. Understanding the JSON-RPC envelope helps when debugging MCP traffic.",
  },
  {
    id: "tools-16",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "During an MCP connection's lifecycle, what happens during the 'initialize' phase?",
    options: [
      "The client and server negotiate protocol version and exchange capabilities",
      "The server immediately deletes its tools",
      "The model is fine-tuned",
      "All resources are streamed to the client",
    ],
    answer: 0,
    explanation:
      "MCP begins with an initialize handshake where client and server agree on a protocol version and declare their capabilities (which primitives and features each supports). Operation only proceeds after this negotiation.",
  },
  {
    id: "tools-17",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "What is MCP 'sampling'?",
    options: [
      "A capability that lets a server request an LLM completion from the client (host) rather than the server holding its own model",
      "A way to lower the temperature of all tools",
      "Randomly dropping tool calls to save tokens",
      "A method for caching resources",
    ],
    answer: 0,
    explanation:
      "Sampling lets an MCP server ask the client to run a model completion on its behalf, so servers can leverage the host's LLM without bundling their own. The host typically keeps a human-in-the-loop checkpoint over sampling requests for safety.",
  },
  {
    id: "tools-18",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "What do MCP 'roots' represent?",
    options: [
      "Filesystem boundaries the client exposes to a server, scoping where it may operate",
      "The root password of the server host",
      "The top of the JSON-RPC message tree",
      "A list of admin users",
    ],
    answer: 0,
    explanation:
      "Roots are a client capability that communicates which directories/URIs a server is allowed to work within, scoping its access. They help enforce least privilege by telling the server the relevant workspace boundaries.",
  },
  {
    id: "tools-19",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "You're designing a tool that both reads and irreversibly deletes records. What is the best practice?",
    options: [
      "Split it into separate, narrowly-scoped tools and clearly mark the destructive one so its risk is explicit",
      "Combine all operations into one tool with a mode flag and no warnings",
      "Hide the delete capability in the description",
      "Make every parameter optional",
    ],
    answer: 0,
    explanation:
      "Tools should be narrow and single-purpose, and destructive actions should be clearly distinguished (e.g. via separate tools and annotations like a destructive hint) so the host can gate them. Bundling read and irreversible delete into one ambiguous tool invites dangerous misuse.",
  },
  {
    id: "tools-20",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "Which tool design choice most reduces the chance the model passes malformed arguments?",
    options: [
      "A precise input_schema with types, enums, required fields, and clear per-parameter descriptions",
      "Accepting a single free-text 'query' string for everything",
      "Removing the schema entirely",
      "Using only optional parameters with no descriptions",
    ],
    answer: 0,
    explanation:
      "A tight JSON Schema (correct types, enums to constrain choices, required fields, and descriptive parameter docs) guides the model toward valid inputs and lets the platform validate them. Loose, undocumented schemas invite malformed calls.",
  },
  {
    id: "tools-21",
    domain: "tools-mcp",
    difficulty: "easy",
    prompt:
      "If you provide tools but set tool_choice to 'auto', what does Claude do?",
    options: [
      "It decides on its own whether to answer directly or call a tool",
      "It is forbidden from using any tool",
      "It must call every tool exactly once",
      "It ignores the user's message",
    ],
    answer: 0,
    explanation:
      "'auto' is the default when tools are present: the model chooses whether a tool call is warranted or whether to respond directly. Use 'any' to require some tool, 'tool' to force a specific one, and 'none' to disable tools.",
  },
  {
    id: "tools-22",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "A tool returns a huge payload that floods the context window on every call. What is a good mitigation?",
    options: [
      "Have the tool return only the relevant fields or a summary/paginated subset, and let the model request more if needed",
      "Always return the entire raw dataset",
      "Disable the tool permanently",
      "Increase temperature so the model ignores the excess",
    ],
    answer: 0,
    explanation:
      "Tools should return concise, relevant output. Returning trimmed fields, summaries, or paginated results (with a way to fetch more) keeps context lean and is part of designing token-efficient tools. Dumping full payloads wastes context and money.",
  },
  {
    id: "tools-23",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "Why expose functionality as an MCP server rather than hardcoding it into one application?",
    options: [
      "Any MCP-compatible host can reuse the same server, avoiding rebuilding the integration for each app",
      "MCP servers run faster than local code in all cases",
      "It removes the need for any authentication",
      "MCP servers cannot be reused, which is the point",
    ],
    answer: 0,
    explanation:
      "MCP's value is standardization and reuse: build a server once and any MCP host (Claude Code, Claude Desktop, IDEs, other apps) can connect to it. This avoids the N-by-M problem of writing a custom integration per app per tool.",
  },
  {
    id: "tools-24",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "After Claude issues a tool_use, you must continue the conversation correctly. What is REQUIRED in the immediate next request?",
    options: [
      "Include the assistant turn with the tool_use and then a user turn containing the matching tool_result before Claude can continue",
      "Delete the tool_use from history",
      "Send only a new system prompt",
      "Switch tool_choice to 'none' permanently",
    ],
    answer: 0,
    explanation:
      "The conversation must preserve the assistant's tool_use block and then provide a user message with the corresponding tool_result (matched by tool_use_id). Only then can Claude incorporate the result and produce its next response.",
  },
  {
    id: "tools-25",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "Which is a sign that a set of tools is poorly scoped for an agent?",
    options: [
      "Tools heavily overlap in purpose and have vague names, so the model frequently picks the wrong one",
      "Each tool does one clear thing with a descriptive name",
      "Destructive tools are clearly separated",
      "Parameters have enums and descriptions",
    ],
    answer: 0,
    explanation:
      "Overlapping, ambiguously-named tools force the model to guess and lead to wrong selections. Good tool suites are minimal, non-overlapping, clearly named, and well-described, mirroring good API design for human developers.",
  },
  {
    id: "tools-26",
    domain: "tools-mcp",
    difficulty: "easy",
    prompt:
      "What is the recommended security posture when granting an MCP server or tool access to systems?",
    options: [
      "Least privilege: grant only the access the tool genuinely needs",
      "Grant full admin access to simplify development",
      "Disable all authentication",
      "Share one credential across every server",
    ],
    answer: 0,
    explanation:
      "Apply least privilege so a compromised or misbehaving tool/server has limited blast radius. Combined with scoping (roots), clear destructive-action labeling, and host-side checkpoints, this is core to safe tool and MCP design.",
  },
  {
    id: "tools-27",
    domain: "tools-mcp",
    difficulty: "medium",
    prompt:
      "An MCP server wants to offer reusable, parameterized workflows the user can trigger by name. Which primitive should it use?",
    options: ["Prompts", "Tools", "Resources", "Sampling"],
    answer: 0,
    explanation:
      "Prompts are the right primitive for user-invoked, parameterized templates/workflows. Tools are for model-initiated function calls, and resources are for application-read context data.",
  },
  {
    id: "tools-28",
    domain: "tools-mcp",
    difficulty: "hard",
    prompt:
      "From a reliability standpoint, why prefer returning structured, machine-readable errors from a tool over a generic 'something went wrong'?",
    options: [
      "Specific errors (what failed, why, and how to fix) let the model self-correct or choose a valid alternative",
      "Generic errors are required by the MCP spec",
      "Structured errors disable parallel tool use",
      "The model cannot read error text at all",
    ],
    answer: 0,
    explanation:
      "Detailed, structured error messages give the model the information it needs to adapt: fix an argument, retry differently, or report a precise problem. Opaque errors leave it guessing, reducing the agent's ability to recover.",
  },
];
