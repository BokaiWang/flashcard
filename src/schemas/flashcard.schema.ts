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
  word: z.string().min(1),
  pronunciation: z.string().min(1),
  meaning: z.string().min(1),
  wordType: z.string().min(1),
  pitchAccent: z.number().int().nonnegative(),
  example: z.string().optional(),
  cloze: z.string(),
});

export type FlashcardSchema = z.infer<typeof flashcardSchema>;
