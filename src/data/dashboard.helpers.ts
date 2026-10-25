import { BookOpen, CheckCircle, Clock, Flame } from "lucide-react";

export const getLearningOverview = ({
  studied,
  mastered,
  due,
  streak,
}: {
  studied: number;
  mastered: number;
  due: number;
  streak: number;
}) => [
  {
    key: "studied",
    counts: studied,
    icon: BookOpen,
    description: "Words studied",
  },
  {
    key: "mastered",
    counts: mastered,
    icon: CheckCircle,
    description: "Mastered",
  },
  {
    key: "due",
    counts: due,
    icon: Clock,
    description: "Due for review",
  },
  {
    key: "streak",
    counts: streak,
    icon: Flame,
    description: "Day streak",
  },
];
