/**
 * AI tutor configuration. Two ways to power live AI on top of the static
 * course (see lib/ai/client.ts):
 *   - "local": ride the user's Claude Code login (their Max/Pro subscription)
 *     via a Node API route that shells out to the `claude` CLI. Local only.
 *   - "byok":  the user's own Anthropic API key, called directly from the
 *     browser. Works anywhere; the key never leaves their machine.
 * Stored in localStorage like the rest of the app. "off" by default, so the
 * course is fully functional with zero setup.
 */

export type AiMode = "off" | "local" | "byok";

export interface AiSettings {
  mode: AiMode;
  /** BYOK only. The user's own Anthropic API key (kept in their browser). */
  apiKey: string;
  /** Optional model override; empty = use the sensible default. */
  model: string;
}

const KEY = "cca-prep:ai:v1";

export const TUTOR_MODEL_DEFAULT = "claude-haiku-4-5-20251001";
export const TUTOR_MODEL_QUALITY = "claude-sonnet-4-6";

export const DEFAULT_AI_SETTINGS: AiSettings = {
  mode: "off",
  apiKey: "",
  model: "",
};

export function loadAiSettings(): AiSettings {
  if (typeof window === "undefined") return DEFAULT_AI_SETTINGS;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_AI_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AiSettings>;
    return {
      mode: parsed.mode === "local" || parsed.mode === "byok" ? parsed.mode : "off",
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey : "",
      model: typeof parsed.model === "string" ? parsed.model : "",
    };
  } catch {
    return DEFAULT_AI_SETTINGS;
  }
}

export function saveAiSettings(settings: AiSettings): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(settings));
}

export function aiEnabled(settings: AiSettings): boolean {
  if (settings.mode === "byok") return settings.apiKey.trim().length > 0;
  return settings.mode === "local";
}
