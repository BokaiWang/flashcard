import axiosInstance from "./apiInstance";
import type { FlashcardType, Mode } from "@/types";

export const fetchFlashcards = async (
  userId: string,
  deckId: string,
  count: number,
  mode: Mode,
) => {
  const response = await axiosInstance.get<FlashcardType[]>(`/flashcards`, {
    params: { userId, deckId, count, mode },
  });

  return response.data;
};
