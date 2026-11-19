import { CheckCircle2, Circle } from "lucide-react";
import { Badge } from "../ui/badge";
import { LearningState } from "@/types";

const LearningStateBadge = ({ state }: { state: LearningState }) => {
  const styles = {
    [LearningState.MASTERED]:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    [LearningState.FAMILIAR]:
      "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
    [LearningState.UNKNOWN]:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
    [LearningState.NEW]:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  }[state];

  const Icon =
    state === LearningState.NEW || state === LearningState.UNKNOWN
      ? Circle
      : CheckCircle2;
  const label = {
    [LearningState.NEW]: "New",
    [LearningState.UNKNOWN]: "Unknown",
    [LearningState.FAMILIAR]: "Familiar",
    [LearningState.MASTERED]: "Mastered",
  }[state];

  return (
    <Badge className={`gap-1 border-0 ${styles}`}>
      <Icon className="size-3.5" />
      {label}
    </Badge>
  );
};

export default LearningStateBadge;
