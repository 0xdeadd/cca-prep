import { renderInline } from "./inline";

export function FeedbackPanel({
  correct,
  explanation,
}: {
  correct: boolean;
  explanation: string;
}) {
  return (
    <div
      role="status"
      className="mt-4 rounded-xl bg-ink-50 px-4 py-3 text-sm leading-relaxed text-ink-700"
    >
      <span
        className={`font-semibold ${correct ? "text-green-700" : "text-red-700"}`}
      >
        {correct ? "Correct. " : "Not quite. "}
      </span>
      {renderInline(explanation)}
    </div>
  );
}
