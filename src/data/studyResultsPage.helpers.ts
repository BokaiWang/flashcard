import { LearningState } from "@/types";
import { CheckCircle2, Layers, RefreshCcw } from "lucide-react";

export const getStats = ({
  studied,
  mastered,
  needPractice,
}: {
  studied: number;
  mastered: number;
  needPractice: number;
}) => [
  {
    key: "studied",
    title: "Studied",
    icon: Layers,
    iconBgColor: "bg-violet-200",
    iconColor: "text-violet-500",
    count: studied,
  },
  {
    key: "mastered",
    title: "Mastered",
    icon: CheckCircle2,
    iconBgColor: "bg-emerald-200",
    iconColor: "text-emerald-500",
    count: mastered,
  },
  {
    key: "needPractice",
    title: "Need practice",
    icon: RefreshCcw,
    iconBgColor: "bg-violet-200",
    iconColor: "text-violet-500",
    count: needPractice,
  },
];

export const LearningStateConfig = [
  {
    state: LearningState.UNKNOWN,
    label: "Unknown",
    color: "bg-red-400",
    dotColor: "bg-red-400",
  },
  {
    state: LearningState.FAMILIAR,
    label: "Familiar",
    color: "bg-amber-300",
    dotColor: "bg-amber-300",
  },
  {
    state: LearningState.MASTERED,
    label: "Mastered",
    color: "bg-violet-500",
    dotColor: "bg-violet-500",
  },
] as const;
