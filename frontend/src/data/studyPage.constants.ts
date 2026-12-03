import { Mode } from "@/types";
import z from "zod";

export const WordOptions = [
  {
    key: "10",
    label: "10",
    value: "10",
  },
  {
    key: "20",
    label: "20",
    value: "20",
  },
  {
    key: "30",
    label: "30",
    value: "30",
  },
  {
    key: "50",
    label: "50",
    value: "50",
  },
];

export const ModeValueTitleMap = new Map([
  [Mode.NEW, "New words only"],
  [Mode.REVIEW, "Review only"],
  [Mode.MIXED, "Mixed practice"],
  [Mode.TEST, "Test"],
]);

export const StudyModes = [
  {
    key: "new",
    title: ModeValueTitleMap.get(Mode.NEW),
    description: "Discover vocabulary you haven't studied",
    value: Mode.NEW,
  },
  {
    key: "review",
    title: ModeValueTitleMap.get(Mode.REVIEW),
    description: "Focus on previously studied words",
    value: Mode.REVIEW,
  },
  {
    key: "mixed",
    title: ModeValueTitleMap.get(Mode.MIXED),
    description: "New vocabulary and previously studied words",
    value: Mode.MIXED,
  },
  {
    key: "test",
    title: ModeValueTitleMap.get(Mode.TEST),
    description: "Multiple-choice exam",
    value: Mode.TEST,
  },
];

export const choiceLabels = ["A", "B", "C", "D"];
export const choiceCount = choiceLabels.length;

export const studyConfigSchema = z.object({
  selectedDeck: z.string().trim().min(1, "Please select a deck."),
  cardCount: z.number().int().min(1, "Choose at least one card."),
  mode: z.enum(Mode),
  dueOnly: z.boolean(),
  ratio: z.number().optional(),
});

export type FormValues = z.infer<typeof studyConfigSchema>;
