import { Mode } from "@/types";

export const WordOptions = [
  {
    key: "10",
    title: "10",
    value: "10",
  },
  {
    key: "20",
    title: "20",
    value: "20",
  },
  {
    key: "30",
    title: "30",
    value: "30",
  },
  {
    key: "50",
    title: "50",
    value: "50",
  },
];

export const StudyModes = [
  {
    key: "new",
    title: "New words only",
    description: "Discover vocabulary you haven't studied",
    value: Mode.NEW,
  },
  {
    key: "review",
    title: "Review only",
    description: "Focus on previously studied words",
    value: Mode.REVIEW,
  },
  {
    key: "mixed",
    title: "Mixed practice",
    description: "New vocabulary and previously studied words",
    value: Mode.MIXED,
  },
  {
    key: "test",
    title: "Test",
    description: "Multiple-choice exam",
    value: Mode.TEST,
  },
];
