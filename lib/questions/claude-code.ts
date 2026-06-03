import type { Question } from "../types";

export const claudeCodeQuestions: Question[] = [
  {
    id: "cc-01",
    domain: "claude-code",
    difficulty: "easy",
    prompt:
      "Where does Claude Code look for PROJECT memory that should be shared with your whole team via version control?",
    options: [
      "./CLAUDE.md in the project root (checked into git)",
      "~/.claude/CLAUDE.md in your home directory",
      "/etc/claude/policy.md managed by the enterprise",
      "A hidden .env file",
    ],
    answer: 0,
    explanation:
      "Project memory lives in CLAUDE.md at the project root and is committed to source control so the whole team shares it. User memory (~/.claude/CLAUDE.md) is personal and applies across all projects; enterprise/managed policy is a separate, organization-wide layer.",
  },
  {
    id: "cc-02",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "Which CLAUDE.md syntax pulls in the contents of another file so you can keep memory modular?",
    options: [
      "@path/to/file.md import syntax",
      "#include <file.md>",
      "{{ import: file.md }}",
      "<!-- src: file.md -->",
    ],
    answer: 0,
    explanation:
      "CLAUDE.md supports imports with the @path syntax (e.g. @docs/standards.md), letting you compose memory from multiple files. Imports are also how you share personal instructions across git worktrees, where a gitignored CLAUDE.local.md would only exist in one worktree, by importing from your home directory (e.g. @~/.claude/my-instructions.md).",
  },
  {
    id: "cc-03",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "A hook should run a command BEFORE a tool executes and be able to block it. Which hook event do you use?",
    options: ["PreToolUse", "PostToolUse", "Stop", "SessionStart"],
    answer: 0,
    explanation:
      "PreToolUse fires before a tool runs and can block the call (via exit code 2 or a JSON permission decision of 'deny'/'ask'). PostToolUse fires after the tool completes; Stop fires when Claude finishes responding; SessionStart fires when a session begins.",
  },
  {
    id: "cc-04",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "A PreToolUse hook exits with code 2 and writes a message to stderr. What happens?",
    options: [
      "The tool call is blocked and the stderr message is fed back to Claude",
      "The tool runs normally and stderr is ignored",
      "Claude Code crashes",
      "The session ends immediately",
    ],
    answer: 0,
    explanation:
      "For hooks, exit code 2 is a blocking error: stderr is returned to Claude so it can react. Exit code 0 is success (stdout shown to the user in transcript mode), and other non-zero codes are non-blocking errors that surface a warning but don't block.",
  },
  {
    id: "cc-05",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "How does a hook receive information about the event that triggered it?",
    options: [
      "As a JSON object on stdin",
      "As command-line flags only",
      "Through environment variables exclusively",
      "It receives nothing; it must guess",
    ],
    answer: 0,
    explanation:
      "Claude Code passes hooks a JSON payload via stdin containing event data such as session_id, the tool name, and tool input/response. Hooks parse stdin to make decisions and can return JSON on stdout to control behavior.",
  },
  {
    id: "cc-06",
    domain: "claude-code",
    difficulty: "easy",
    prompt:
      "What two fields are REQUIRED in a Skill's SKILL.md YAML frontmatter?",
    options: [
      "name and description",
      "title and version",
      "id and author",
      "command and model",
    ],
    answer: 0,
    explanation:
      "A Skill is a directory containing SKILL.md whose frontmatter must include name and description. The description is critical: it is what Claude uses to decide when to invoke the skill. allowed-tools is an optional field.",
  },
  {
    id: "cc-07",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "Why is 'progressive disclosure' central to how Agent Skills work?",
    options: [
      "Only the skill's name and description load at startup; the full SKILL.md and bundled files load only when the skill is triggered",
      "The entire skill, including all referenced files, is always loaded into context",
      "Skills are revealed to the user one line at a time",
      "Skills disclose their source code to other skills",
    ],
    answer: 0,
    explanation:
      "Progressive disclosure keeps context lean: Claude sees just each skill's name and description until one is relevant, then loads the full SKILL.md (and any scripts/reference files it points to) on demand. This lets you ship many skills without bloating the context window.",
  },
  {
    id: "cc-08",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "What primarily determines WHEN Claude decides to invoke a particular Skill?",
    options: [
      "The skill's description field matching the user's request",
      "The alphabetical order of skill names",
      "The size of the SKILL.md file",
      "Whether the skill has an icon",
    ],
    answer: 0,
    explanation:
      "Skills are model-invoked. Claude matches the user's intent against each skill's description, so a clear, specific description with good trigger language is the single biggest factor in whether the right skill fires.",
  },
  {
    id: "cc-09",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "Which artifacts can a single Claude Code PLUGIN bundle together?",
    options: [
      "Slash commands, subagents, skills, hooks, and MCP servers",
      "Only slash commands",
      "Only MCP servers",
      "Only a CLAUDE.md file",
    ],
    answer: 0,
    explanation:
      "A plugin packages any combination of slash commands, subagents (agents), skills, hooks, and MCP server definitions behind a single install. This is how teams distribute a coherent set of Claude Code extensions.",
  },
  {
    id: "cc-10",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "How do users typically discover and install third-party plugins?",
    options: [
      "By adding a plugin marketplace and installing plugins from it (e.g. /plugin marketplace add, then /plugin install)",
      "By editing the Claude Code binary",
      "By emailing Anthropic support",
      "Plugins cannot be installed by users",
    ],
    answer: 0,
    explanation:
      "Plugins are distributed through marketplaces. You add a marketplace (a repo with a .claude-plugin/marketplace.json) and then install named plugins from it. The /plugin interface manages adding marketplaces and installing/enabling plugins.",
  },
  {
    id: "cc-11",
    domain: "claude-code",
    difficulty: "easy",
    prompt:
      "Where are custom PROJECT-scoped slash commands defined?",
    options: [
      "Markdown files in .claude/commands/ in the project",
      "Inside package.json scripts",
      "In the system PATH",
      "Only in ~/.claude/CLAUDE.md",
    ],
    answer: 0,
    explanation:
      "Custom slash commands are Markdown files in .claude/commands/ (project scope) or ~/.claude/commands/ (personal scope). The filename becomes the command name, and frontmatter can set allowed-tools, argument-hint, description, and model.",
  },
  {
    id: "cc-12",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "In a custom slash command file, how do you reference the arguments the user passed?",
    options: [
      "With $ARGUMENTS (all of them) or $1, $2, ... for positional arguments",
      "With %ARG% only",
      "Arguments are not supported in slash commands",
      "By reading them from an environment variable named CLAUDE_ARGS",
    ],
    answer: 0,
    explanation:
      "Slash command bodies interpolate $ARGUMENTS for the full argument string and $1, $2, etc. for individual positional arguments. You can also embed file contents with @file and run shell commands with the !`command` syntax.",
  },
  {
    id: "cc-13",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "What is a key property of a Claude Code SUBAGENT compared to the main session?",
    options: [
      "It runs in its own separate context window",
      "It shares the exact same context window as the main agent",
      "It cannot use any tools",
      "It must be written in Python",
    ],
    answer: 0,
    explanation:
      "Subagents operate in their own isolated context window with their own system prompt and (optionally) a restricted tool set. This keeps their work from cluttering the main thread and lets you specialize them, at the cost of not sharing the main context automatically.",
  },
  {
    id: "cc-14",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "In a subagent definition, what happens if you OMIT the 'tools' field in the frontmatter?",
    options: [
      "The subagent inherits all tools available to the main thread",
      "The subagent gets no tools at all",
      "The subagent fails to load",
      "The subagent can only use Read",
    ],
    answer: 0,
    explanation:
      "If the tools field is omitted, a subagent inherits all available tools (including MCP tools). Specifying tools restricts the subagent to just that list, which is good practice for least-privilege specialization.",
  },
  {
    id: "cc-15",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "Which settings file is intended for personal, machine-specific overrides that should NOT be committed to source control?",
    options: [
      ".claude/settings.local.json",
      ".claude/settings.json",
      "~/.claude/CLAUDE.md",
      "package.json",
    ],
    answer: 0,
    explanation:
      ".claude/settings.local.json holds personal project overrides and is gitignored by default. .claude/settings.json is the shared, committed project settings; ~/.claude/settings.json is your user-level settings across all projects.",
  },
  {
    id: "cc-16",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "Among settings sources, which has the HIGHEST precedence?",
    options: [
      "Enterprise managed policy settings",
      "User settings (~/.claude/settings.json)",
      "Project settings (.claude/settings.json)",
      "Local project settings (.claude/settings.local.json)",
    ],
    answer: 0,
    explanation:
      "Enterprise-managed policy settings override everything, which is how organizations enforce guardrails. Below that, precedence runs command-line args, then local project, then shared project, then user settings.",
  },
  {
    id: "cc-17",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "Which permission rule allows Claude to run any npm test command without prompting?",
    options: [
      'A permissions.allow entry like "Bash(npm run test:*)"',
      'Setting "model": "npm"',
      'Adding "npm" to the env block',
      'Putting npm in CLAUDE.md',
    ],
    answer: 0,
    explanation:
      "Permissions use a Tool(specifier) syntax. Bash(npm run test:*) in the permissions.allow array lets matching commands run without a prompt. Permissions have allow, ask, and deny lists, and deny always wins over allow.",
  },
  {
    id: "cc-18",
    domain: "claude-code",
    difficulty: "easy",
    prompt:
      "Where is the standard project-scoped MCP server configuration that you commit so teammates get the same servers?",
    options: [
      ".mcp.json at the project root",
      "mcp-servers.yaml in your home directory",
      "Inside CLAUDE.md",
      "There is no file; servers must be added by hand every session",
    ],
    answer: 0,
    explanation:
      "Project-scoped MCP servers are defined in .mcp.json at the project root and committed so everyone on the team shares the configuration. You can also add servers at local or user scope via the claude mcp add command.",
  },
  {
    id: "cc-19",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "For a local MCP server that Claude Code launches as a child process, which transport is used?",
    options: [
      "stdio (the server runs as a subprocess and communicates over stdin/stdout)",
      "Only WebSocket",
      "Only email",
      "stdio is not supported by Claude Code",
    ],
    answer: 0,
    explanation:
      "Local MCP servers typically use the stdio transport: Claude Code spawns the server as a subprocess and exchanges JSON-RPC messages over stdin/stdout. Remote servers use HTTP-based transports (Streamable HTTP or the older SSE).",
  },
  {
    id: "cc-20",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "Which hook event is the right place to add extra context to EVERY user prompt before Claude sees it?",
    options: ["UserPromptSubmit", "PostToolUse", "SubagentStop", "PreCompact"],
    answer: 0,
    explanation:
      "UserPromptSubmit runs when the user submits a prompt and can inject additional context (its stdout is added to the prompt) or block the prompt. PostToolUse runs after tools, SubagentStop after a subagent finishes, and PreCompact before context compaction.",
  },
  {
    id: "cc-21",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "You want a hook to automatically run a code formatter every time Claude edits a file. Which event and matcher are most appropriate?",
    options: [
      "PostToolUse matching the Edit/Write tools",
      "PreToolUse matching Read",
      "SessionStart with no matcher",
      "Stop matching Bash",
    ],
    answer: 0,
    explanation:
      "Auto-formatting after edits belongs in a PostToolUse hook matched to the file-editing tools (Edit, Write, MultiEdit). It fires once the edit has been written, so the formatter operates on the new content.",
  },
  {
    id: "cc-22",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "What is the purpose of an output style in Claude Code?",
    options: [
      "It adapts Claude's system prompt to change how it behaves (e.g. more explanatory or teaching-oriented)",
      "It changes the terminal color theme only",
      "It compresses the context window",
      "It defines MCP server credentials",
    ],
    answer: 0,
    explanation:
      "Output styles modify Claude Code's underlying system prompt to change its behavior and tone, with built-ins like Explanatory and Learning. They are a different mechanism from CLAUDE.md (which adds project context) and from skills (which add capabilities).",
  },
  {
    id: "cc-23",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "What is a good practice when writing CLAUDE.md to keep it effective?",
    options: [
      "Keep it concise and specific, focusing on instructions Claude should always follow",
      "Paste the entire codebase into it",
      "Write it as a long narrative essay",
      "Leave it empty so Claude figures things out",
    ],
    answer: 0,
    explanation:
      "CLAUDE.md is most effective when concise and specific: commands, conventions, do/don't rules, and project facts that aren't obvious from the code. It is loaded into context every session, so bloat costs tokens and dilutes the important instructions.",
  },
  {
    id: "cc-24",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "An automated behavior like 'whenever Claude finishes, run the test suite' cannot be enforced by writing it in CLAUDE.md alone. Why?",
    options: [
      "CLAUDE.md is guidance Claude may follow; deterministic 'always run X on event Y' behavior requires a hook the harness executes",
      "CLAUDE.md only supports MCP servers",
      "Hooks and CLAUDE.md are identical in effect",
      "Such behavior is impossible in Claude Code",
    ],
    answer: 0,
    explanation:
      "CLAUDE.md is instructions the model is asked to follow, not a guarantee. To make an action happen deterministically on an event (Stop, PostToolUse, etc.), you configure a hook in settings.json, which the harness runs regardless of the model's choices.",
  },
  {
    id: "cc-25",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "A subagent's 'description' frontmatter field is most important because:",
    options: [
      "It is what Claude uses to decide when to delegate to that subagent",
      "It sets the subagent's temperature",
      "It is shown only to end users, never to Claude",
      "It controls the subagent's color in the UI",
    ],
    answer: 0,
    explanation:
      "Like skills, subagents are selected based on their description. A precise description that states when the subagent should be used drives automatic delegation. Writing 'use proactively for X' style descriptions improves routing.",
  },
  {
    id: "cc-26",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "Which permission mode lets Claude apply file edits automatically without asking each time, while still prompting for other actions?",
    options: ["acceptEdits", "bypassPermissions", "plan", "deny-all"],
    answer: 0,
    explanation:
      "acceptEdits auto-approves file edits but still gates other actions. plan mode restricts Claude to read-only analysis and planning, and bypassPermissions disables prompts entirely (use with great caution). default prompts as needed.",
  },
  {
    id: "cc-27",
    domain: "claude-code",
    difficulty: "easy",
    prompt:
      "A Skill needs to ship a helper Python script that Claude can run. Where does that script live?",
    options: [
      "In the skill's own directory, referenced from SKILL.md",
      "It must be published to PyPI first",
      "Inside settings.json",
      "Skills cannot include scripts",
    ],
    answer: 0,
    explanation:
      "A skill is a self-contained directory: SKILL.md plus any supporting files (scripts, templates, reference docs). SKILL.md can instruct Claude to execute a bundled script. These extra files load only when the skill is active (progressive disclosure).",
  },
  {
    id: "cc-28",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "You want to inspect or modify the conversation right before Claude Code compacts context. Which hook fires there?",
    options: ["PreCompact", "PostToolUse", "Notification", "SessionEnd"],
    answer: 0,
    explanation:
      "PreCompact runs immediately before a compaction (manual or auto), letting you take action ahead of summarization. SessionEnd runs when the session ends; Notification runs when Claude Code sends a notification.",
  },
  {
    id: "cc-29",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "What is the safest way to grant Claude Code access to a secret an MCP server needs?",
    options: [
      "Reference an environment variable in the MCP config rather than hardcoding the secret",
      "Paste the raw secret into CLAUDE.md so it's always loaded",
      "Commit the secret in .mcp.json",
      "Put the secret in a slash command argument hint",
    ],
    answer: 0,
    explanation:
      "MCP server configs can reference environment variables (e.g. ${VAR}) so secrets aren't committed. Hardcoding a key in .mcp.json (which is committed) or in CLAUDE.md would leak it into source control and context.",
  },
  {
    id: "cc-30",
    domain: "claude-code",
    difficulty: "medium",
    prompt:
      "Which is the correct mental model for choosing between a Skill and a subagent?",
    options: [
      "A skill packages instructions/assets to extend how Claude does a task in-context; a subagent runs a delegated task in its own isolated context window",
      "They are identical and interchangeable",
      "Skills require a separate API key; subagents do not",
      "Subagents cannot use tools but skills can",
    ],
    answer: 0,
    explanation:
      "Skills inject procedural knowledge and assets into the current agent's flow via progressive disclosure. Subagents are separate agents with their own context, system prompt, and tool scope, ideal for isolating a focused subtask. They solve different problems and can be combined.",
  },
  {
    id: "cc-31",
    domain: "claude-code",
    difficulty: "hard",
    prompt:
      "A teammate reports that a permission they added to permissions.allow still triggers a prompt. What is the most likely cause?",
    options: [
      "A matching entry in permissions.deny or a higher-precedence settings file is overriding it",
      "Claude Code ignores the allow list entirely",
      "Allow rules only work for MCP tools",
      "The allow list requires a server restart that is impossible",
    ],
    answer: 0,
    explanation:
      "deny rules take precedence over allow, and higher-precedence settings layers (enterprise, local) can override a project allow rule. Check for a conflicting deny entry or a more specific/higher-priority rule before assuming the syntax is wrong.",
  },
];
