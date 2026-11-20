import { LearningState, type Progress } from "@/types";
import z from "zod";

export const progressSchema = z.object({
  flashcardId: z.string().min(1),
  learningState: z.enum(LearningState).optional(),
  incorrectCount: z.number().int().nonnegative().optional(),
  correctCount: z.number().int().nonnegative().optional(),
  lastReviewedAt: z.iso.datetime().optional(),
  nextReviewAt: z.iso.datetime().optional(),
  interval: z.number().int().nonnegative().optional(),
}) satisfies z.ZodType<Progress>;

export const flashcardSchema = z.object({
  word: z.string().trim().min(1, "Word is required"),
  pronunciation: z.string().trim().min(1, "Pronunciation is required"),
  meaning: z.string().trim().min(1, "Meaning is required"),
  wordType: z.string().trim().min(1, "Word type is required"),
  pitchAccent: z
    .number({ error: "Pitch accent is required" })
    .int("Pitch accent must be a whole number")
    .nonnegative("Pitch accent cannot be negative"),
  example: z.string().trim().min(1, "Example sentence is required"),
  cloze: z.string().trim().min(1, "Cloze is required"),
});

export type FlashcardSchema = z.infer<typeof flashcardSchema>;
