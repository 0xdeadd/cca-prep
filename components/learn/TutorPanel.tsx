"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Lesson, LessonStep } from "@/lib/course/types";
import { askTutor, type ChatMsg } from "@/lib/ai/client";
import { aiEnabled, loadAiSettings } from "@/lib/ai/settings";
import { quickActions, stepContext, tutorSystem } from "@/lib/ai/tutor-prompt";
import { renderInline } from "./inline";

export function TutorPanel({ lesson, step }: { lesson: Lesson; step: LessonStep }) {
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEnabled(aiEnabled(loadAiSettings()));
    setMounted(true);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading]);

  const system = useMemo(
    () => `${tutorSystem()}\n\nCurrent step context:\n${stepContext(lesson, step)}`,
    [lesson, step],
  );
  const actions = useMemo(() => quickActions(step), [step]);

  async function send(question: string) {
    if (loading) return;
    setError(null);
    const next: ChatMsg[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const reply = await askTutor({ system, messages: next });
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  if (!mounted) return null;

  // AI not configured: gentle nudge to Settings.
  if (!enabled) {
    return (
      <div className="text-center text-xs text-ink-400">
        Stuck?{" "}
        <Link href="/settings" className="font-semibold text-clay-600 hover:underline">
          Turn on the AI tutor
        </Link>{" "}
        to ask for a hint.
      </div>
    );
  }

  if (!open) {
    return (
      <div className="text-center">
        <button
          onClick={() => setOpen(true)}
          className="rounded-xl border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-50"
        >
          ✦ Ask the AI tutor
        </button>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-ink-100 px-4 py-2.5">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-800">
          ✦ AI tutor
        </span>
        <button
          onClick={() => setOpen(false)}
          className="text-xs font-medium text-ink-400 hover:text-ink-700"
        >
          Close
        </button>
      </div>

      {messages.length > 0 && (
        <div ref={scrollRef} className="max-h-72 space-y-3 overflow-y-auto px-4 py-3">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "text-right" : ""}>
              <div
                className={`inline-block max-w-[92%] whitespace-pre-wrap rounded-xl px-3 py-2 text-left text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-clay-500 text-white"
                    : "bg-ink-50 text-ink-700"
                }`}
              >
                {m.role === "assistant" ? renderInline(m.content) : m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="text-sm text-ink-400">Thinking…</div>
          )}
        </div>
      )}

      {error && (
        <p className="px-4 py-2 text-xs text-red-600">{error}</p>
      )}

      <div className="border-t border-ink-100 px-4 py-3">
        <div className="flex flex-wrap gap-2">
          {actions.map((a) => (
            <button
              key={a.label}
              onClick={() => send(a.question)}
              disabled={loading}
              className="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700 hover:bg-ink-50 disabled:opacity-50"
            >
              {a.label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && input.trim() && !loading) send(input.trim());
            }}
            placeholder="Ask anything about this step…"
            className="flex-1 rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 outline-none placeholder:text-ink-400 focus:border-clay-400"
          />
          <button
            onClick={() => input.trim() && send(input.trim())}
            disabled={loading || !input.trim()}
            className="btn-primary px-3 py-2"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
