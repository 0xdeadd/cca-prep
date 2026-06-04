import {
  TUTOR_MODEL_DEFAULT,
  loadAiSettings,
  type AiSettings,
} from "./settings";

export interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

export interface AskOpts {
  system: string;
  messages: ChatMsg[];
  model?: string;
  maxTokens?: number;
}

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_VERSION = "2023-06-01";

/** Whether a local Claude Code bridge is reachable (and how). */
export interface LocalStatus {
  localAvailable: boolean;
  hasEnvKey: boolean;
  reason: string;
}

export async function pingLocal(): Promise<LocalStatus> {
  try {
    const res = await fetch("/api/tutor", { method: "GET" });
    if (!res.ok) return { localAvailable: false, hasEnvKey: false, reason: `status ${res.status}` };
    return (await res.json()) as LocalStatus;
  } catch (e) {
    return { localAvailable: false, hasEnvKey: false, reason: String(e) };
  }
}

/** BYOK: call the Anthropic Messages API directly from the browser. */
async function askDirect(settings: AiSettings, opts: AskOpts): Promise<string> {
  const res = await fetch(ANTHROPIC_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": settings.apiKey.trim(),
      "anthropic-version": ANTHROPIC_VERSION,
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: opts.model || settings.model || TUTOR_MODEL_DEFAULT,
      max_tokens: opts.maxTokens ?? 700,
      system: opts.system,
      messages: opts.messages,
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Anthropic API error ${res.status}: ${detail.slice(0, 300)}`);
  }
  const data = await res.json();
  const text = data?.content?.find((b: { type: string }) => b.type === "text")?.text;
  if (typeof text !== "string") throw new Error("Unexpected API response shape");
  return text.trim();
}

/** Local: ride the user's Claude Code login via the Node API route. */
async function askLocal(settings: AiSettings, opts: AskOpts): Promise<string> {
  const res = await fetch("/api/tutor", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      system: opts.system,
      messages: opts.messages,
      model: opts.model || settings.model || "",
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Local tutor error ${res.status}: ${detail.slice(0, 300)}`);
  }
  const data = await res.json();
  if (typeof data?.text !== "string") throw new Error(data?.error || "No response from local Claude Code");
  return data.text.trim();
}

/**
 * Ask the tutor. Routes to the configured backend. Throws a friendly error if
 * AI is off or misconfigured, the caller surfaces it in the UI.
 */
export async function askTutor(opts: AskOpts): Promise<string> {
  const settings = loadAiSettings();
  if (settings.mode === "byok") {
    if (!settings.apiKey.trim()) throw new Error("Add your Anthropic API key in Settings to use the tutor.");
    return askDirect(settings, opts);
  }
  if (settings.mode === "local") {
    return askLocal(settings, opts);
  }
  throw new Error("The AI tutor is off. Turn it on in Settings.");
}
