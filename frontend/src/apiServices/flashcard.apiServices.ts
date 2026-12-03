import axiosInstance from "./apiInstance";
import type { FlashcardType, Mode } from "@/types";

export const fetchStudyCards = async ({
  deckId,
  cardCount,
  mode,
  ratio,
  dueOnly,
}: {
  deckId: string;
  cardCount: number;
  mode: Mode;
  ratio?: number;
  dueOnly?: boolean;
}) => {
  const response = await axiosInstance.get<FlashcardType[]>(`/flashcards`, {
    params: { deckId, cardCount, mode, ratio, dueOnly },
  });

  return response.data;
};

export const fetchFlashcards = async () => {
  const response = await axiosInstance.get<FlashcardType[]>("/flashcards/all");

  return response.data;
};

export const deleteManyFlashcards = async (flashcardIds: string[]) => {
  const response = await axiosInstance.post("/flashcards/bulk-delete", {
    flashcardIds,
  });

  return response.data;
};

export const cloneFlashcards = async (flashcardIds: string[]) => {
  const response = await axiosInstance.post<{
    clones: FlashcardType[];
    unavailableFlashcardIds: string[];
  }>("/flashcards/clone", { flashcardIds });

  return response.data;
};

export const deleteFlashcard = async (flashcardId: string) => {
  const response = await axiosInstance.delete(`/flashcards/${flashcardId}`);

  return response.data;
};

export const createFlashcard = async (flashcard: Omit<FlashcardType, "id">) => {
  const response = await axiosInstance.post("/flashcards", flashcard);

  return response.data;
};

export const updateFlashcard = async ({
  cardId,
  flashcard,
}: {
  cardId: string;
  flashcard: Omit<FlashcardType, "id">;
}) => {
  const response = await axiosInstance.patch(`/flashcards/${cardId}`, {
    ...flashcard,
  });

  return response.data;
};
