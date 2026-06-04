"use client";

export function CheckControls({
  checked,
  correct,
  canCheck,
  onCheck,
  onRetry,
}: {
  checked: boolean;
  correct: boolean;
  canCheck: boolean;
  onCheck: () => void;
  onRetry: () => void;
}) {
  if (!checked) {
    return (
      <button onClick={onCheck} disabled={!canCheck} className="btn-primary mt-4">
        Check answer
      </button>
    );
  }
  if (!correct) {
    return (
      <button onClick={onRetry} className="btn-ghost mt-3">
        Try again
      </button>
    );
  }
  return null;
}
