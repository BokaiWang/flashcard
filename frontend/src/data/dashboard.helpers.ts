import { BookOpen, CheckCircle, Clock } from "lucide-react";

export const getLearningOverview = ({
  studied,
  mastered,
  due,
}: {
  studied: number;
  mastered: number;
  due: number;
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
];
