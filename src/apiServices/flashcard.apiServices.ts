import axiosInstance from "./apiInstance";
import type { FlashcardType, Mode } from "@/types";

export const fetchFlashcards = async ({
  deckId,
  cardCount,
  mode,
  ratio,
}: {
  deckId: string;
  cardCount: number;
  mode: Mode;
  ratio?: number;
}) => {
  const response = await axiosInstance.get<FlashcardType[]>(`/flashcards`, {
    params: { deckId, cardCount, mode, ratio },
  });

  return response.data;
};
