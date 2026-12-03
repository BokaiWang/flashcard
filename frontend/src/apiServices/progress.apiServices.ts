import type { Progress } from "@/types";
import axiosInstance from "./apiInstance";

export const saveProgresses = async (session: {
  deckId: string;
  progresses: Progress[];
}) => {
  const response = await axiosInstance.post("/flashcard-progresses", session);

  return response.data;
};

export const updateProgresses = async (progresses: Progress[]) => {
  const response = await axiosInstance.patch("/flashcard-progresses", {
    progresses,
  });

  return response.data;
};

export const saveTestResults = async (
  testResults: { flashcardId: string; isCorrect: boolean }[],
) => {
  const response = await axiosInstance.patch(
    "/flashcard-progresses/test-resultss",
    testResults,
  );

  return response.data;
};
