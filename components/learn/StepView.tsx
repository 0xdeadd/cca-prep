import type { LessonStep } from "@/lib/course/types";
import { ConceptBlocks } from "./ConceptBlocks";
import { ChoiceStep } from "./steps/ChoiceStep";
import { OrderStep } from "./steps/OrderStep";
import { CategorizeStep } from "./steps/CategorizeStep";
import { BuildStep } from "./steps/BuildStep";
import { SpotStep } from "./steps/SpotStep";
import { FillStep } from "./steps/FillStep";

export function StepView({
  step,
  onChecked,
}: {
  step: LessonStep;
  onChecked: (correct: boolean) => void;
}) {
  switch (step.kind) {
    case "concept":
      return (
        <div>
          <h2 className="text-lg font-bold text-ink-900">{step.heading}</h2>
          <div className="mt-3">
            <ConceptBlocks body={step.body} />
          </div>
        </div>
      );
    case "mcq":
    case "multi":
      return <ChoiceStep step={step} onChecked={onChecked} />;
    case "order":
      return <OrderStep step={step} onChecked={onChecked} />;
    case "categorize":
      return <CategorizeStep step={step} onChecked={onChecked} />;
    case "build":
      return <BuildStep step={step} onChecked={onChecked} />;
    case "spot":
      return <SpotStep step={step} onChecked={onChecked} />;
    case "fill":
      return <FillStep step={step} onChecked={onChecked} />;
  }
}

/** Short, human label per step kind for the progress UI. */
export function stepKindLabel(kind: LessonStep["kind"]): string {
  switch (kind) {
    case "concept":
      return "Learn";
    case "mcq":
      return "Question";
    case "multi":
      return "Select all";
    case "order":
      return "Sequence";
    case "categorize":
      return "Sort";
    case "build":
      return "Build";
    case "spot":
      return "Find the bug";
    case "fill":
      return "Recall";
  }
}
