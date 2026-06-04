"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_AI_SETTINGS,
  TUTOR_MODEL_DEFAULT,
  TUTOR_MODEL_QUALITY,
  loadAiSettings,
  saveAiSettings,
  type AiMode,
  type AiSettings,
} from "@/lib/ai/settings";
import { askTutor, pingLocal, type LocalStatus } from "@/lib/ai/client";

const MODES: { id: AiMode; label: string; desc: string }[] = [
  { id: "off", label: "Off", desc: "No live AI. The course and grading work fully without it." },
  {
    id: "local",
    label: "Local Claude Code (your Max sub)",
    desc: "When you run this app locally, the tutor rides your Claude Code login. $0 per call, but only works on your machine.",
  },
  {
    id: "byok",
    label: "Your Anthropic API key",
    desc: "Paste your own API key. Works on the hosted site too. This is the pay-per-use API, separate from a Max subscription. Your key stays in this browser.",
  },
];

const MODEL_OPTIONS = [
  { value: "", label: "Auto (recommended)" },
  { value: TUTOR_MODEL_DEFAULT, label: "Haiku (fast, cheap)" },
  { value: TUTOR_MODEL_QUALITY, label: "Sonnet (higher quality)" },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<AiSettings>(DEFAULT_AI_SETTINGS);
  const [mounted, setMounted] = useState(false);
  const [local, setLocal] = useState<LocalStatus | null>(null);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setSettings(loadAiSettings());
    setMounted(true);
    pingLocal().then(setLocal);
  }, []);

  function update(patch: Partial<AiSettings>) {
    setSettings((s) => ({ ...s, ...patch }));
    setSaved(false);
    setTestResult(null);
  }

  function save() {
    saveAiSettings(settings);
    setSaved(true);
  }

  async function test() {
    saveAiSettings(settings);
    setSaved(true);
    setTesting(true);
    setTestResult(null);
    try {
      const reply = await askTutor({
        system: "You are a friendly tutor. Reply in one short sentence.",
        messages: [{ role: "user", content: "Say hello and confirm the tutor is working." }],
        maxTokens: 60,
      });
      setTestResult({ ok: true, text: reply });
    } catch (e) {
      setTestResult({ ok: false, text: e instanceof Error ? e.message : String(e) });
    } finally {
      setTesting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-clay-600">
          Settings
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-900">
          AI tutor
        </h1>
        <p className="mt-2 text-ink-600">
          Optional. Add a live tutor that gives hints and explanations on any
          lesson step. The course itself works fully offline without this.
        </p>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
          How to power it
        </h2>
        <div className="mt-3 space-y-2">
          {MODES.map((m) => {
            const on = settings.mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => update({ mode: m.id })}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  on ? "border-clay-400 bg-clay-50" : "border-ink-200 bg-white hover:bg-ink-50"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    on ? "border-clay-500 bg-clay-500 text-white" : "border-ink-300 text-transparent"
                  }`}
                >
                  ●
                </span>
                <span>
                  <span className="font-semibold text-ink-900">{m.label}</span>
                  <span className="mt-0.5 block text-sm text-ink-500">{m.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Local detection */}
      {settings.mode === "local" && (
        <div className="card p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
            Local Claude Code
          </h2>
          {mounted && local ? (
            <div
              className={`mt-3 rounded-xl px-4 py-3 text-sm ${
                local.localAvailable
                  ? "bg-green-50 text-green-800"
                  : "bg-amber-50 text-amber-900"
              }`}
            >
              {local.localAvailable ? "✓ " : "⚠ "}
              {local.reason}
              {!local.localAvailable && (
                <span className="mt-1 block text-amber-800">
                  Install Claude Code and run <code className="font-mono">claude login</code>, or
                  switch to a BYOK key above for hosted use.
                </span>
              )}
            </div>
          ) : (
            <p className="mt-3 text-sm text-ink-400">Checking…</p>
          )}
        </div>
      )}

      {/* BYOK key */}
      {settings.mode === "byok" && (
        <div className="card p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
            Anthropic API key
          </h2>
          <input
            type="password"
            value={settings.apiKey}
            onChange={(e) => update({ apiKey: e.target.value })}
            placeholder="sk-ant-…"
            className="mt-3 w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 font-mono text-sm text-ink-900 outline-none focus:border-clay-400"
          />
          <p className="mt-2 text-xs text-ink-400">
            Get one at console.anthropic.com. It is stored only in this browser
            (localStorage) and sent directly to Anthropic, never to this app&apos;s
            server.
          </p>
        </div>
      )}

      {/* Model + actions */}
      {settings.mode !== "off" && (
        <div className="card p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">
            Model
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {MODEL_OPTIONS.map((m) => (
              <button
                key={m.value}
                onClick={() => update({ model: m.value })}
                className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  settings.model === m.value
                    ? "border-clay-500 bg-clay-500 text-white"
                    : "border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-400">
            On local mode, Auto uses your Claude Code default model (great on a
            Max plan). On BYOK, Auto uses Haiku to keep costs low.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button onClick={save} className="btn-primary">
          {saved ? "Saved ✓" : "Save settings"}
        </button>
        {settings.mode !== "off" && (
          <button onClick={test} disabled={testing} className="btn-ghost">
            {testing ? "Testing…" : "Test the tutor"}
          </button>
        )}
      </div>

      {testResult && (
        <div
          className={`card p-4 text-sm ${
            testResult.ok ? "text-ink-700" : "text-red-700"
          }`}
        >
          <span className="font-semibold">
            {testResult.ok ? "Tutor replied: " : "Test failed: "}
          </span>
          {testResult.text}
        </div>
      )}
    </div>
  );
}
