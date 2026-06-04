import type { ReactNode } from "react";

/** Renders **bold** and `inline code` in lesson prose. Plain text otherwise. */
export function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) {
      out.push(
        <strong key={k++} className="font-semibold text-ink-900">
          {t.slice(2, -2)}
        </strong>,
      );
    } else {
      out.push(
        <code
          key={k++}
          className="rounded bg-ink-100 px-1 py-0.5 font-mono text-[0.85em] text-ink-800"
        >
          {t.slice(1, -1)}
        </code>,
      );
    }
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
