import type { ContentBlock } from "@/lib/course/types";
import { renderInline } from "./inline";

const CALLOUT_STYLES: Record<string, string> = {
  info: "border-ink-200 bg-ink-50 text-ink-700",
  tip: "border-green-300 bg-green-50 text-green-900",
  warn: "border-amber-300 bg-amber-50 text-amber-900",
};

const CALLOUT_LABEL: Record<string, string> = {
  info: "Note",
  tip: "Tip",
  warn: "Watch out",
};

export function ConceptBlocks({ body }: { body: ContentBlock[] }) {
  return (
    <div className="space-y-3">
      {body.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="leading-relaxed text-ink-700">
                {renderInline(b.text)}
              </p>
            );
          case "code":
            return (
              <pre
                key={i}
                className="overflow-x-auto rounded-xl bg-ink-900 p-4 text-xs leading-relaxed text-ink-50"
              >
                {b.lang && (
                  <span className="mb-2 block select-none text-[10px] font-semibold uppercase tracking-wide text-ink-400">
                    {b.lang}
                  </span>
                )}
                <code className="font-mono">{b.code}</code>
              </pre>
            );
          case "callout":
            return (
              <div
                key={i}
                className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                  CALLOUT_STYLES[b.tone] ?? CALLOUT_STYLES.info
                }`}
              >
                <span className="mr-1 font-semibold">
                  {CALLOUT_LABEL[b.tone] ?? "Note"}:
                </span>
                {renderInline(b.text)}
              </div>
            );
          case "list":
            return b.ordered ? (
              <ol
                key={i}
                className="list-decimal space-y-1 pl-5 leading-relaxed text-ink-700 marker:text-ink-400"
              >
                {b.items.map((it, j) => (
                  <li key={j}>{renderInline(it)}</li>
                ))}
              </ol>
            ) : (
              <ul
                key={i}
                className="list-disc space-y-1 pl-5 leading-relaxed text-ink-700 marker:text-ink-300"
              >
                {b.items.map((it, j) => (
                  <li key={j}>{renderInline(it)}</li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
