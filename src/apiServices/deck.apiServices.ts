import axiosInstance from "./apiInstance";
import type { DeckType, FlashcardType } from "@/types";

export const fetchDecks = async () => {
  const response = await axiosInstance.get<DeckType[]>(`/decks`);
  return response.data;
};

export const fetchDeckDetails = async (deckId: string) => {
  const response = await axiosInstance.get<DeckType>(`/decks/${deckId}`);
  return response.data;
};

export const createDeck = async (name: string) => {
  const response = await axiosInstance.post<DeckType>(`/decks`, { name });
  return response.data;
};

export const updateDeck = async (deckId: string, name: string) => {
  const response = await axiosInstance.patch<DeckType>(`/decks/${deckId}`, {
    name,
  });
  return response.data;
};

export const deleteDeck = async (deckId: string) => {
  const response = await axiosInstance.delete<DeckType>(`/decks/${deckId}`);
  return response.data;
};

export const deleteDecks = async (deckIds: string[]) => {
  const response = await axiosInstance.post<{ count: number }>(
    `/decks/bulk-delete`,
    { deckIds },
  );
  return response.data;
};

export const addFlashcardsToDeck = async ({
  deckId,
  flashcardIds,
}: {
  deckId: string;
  flashcardIds: string[];
}) => {
  const response = await axiosInstance.post(`/decks/${deckId}/flashcards`, {
    flashcardIds,
  });

  return response.data;
};

export const createAndAddFlashcardToDeck = async ({
  deckId,
  flashcard,
}: {
  deckId: string;
  flashcard: Omit<FlashcardType, "id">;
}) => {
  const response = await axiosInstance.post(
    `/decks/${deckId}/flashcards/create-and-add`,
    { ...flashcard },
  );

  return response.data;
};

export const removeFlashcardsFromDeck = async ({
  deckId,
  flashcardIds,
}: {
  deckId: string;
  flashcardIds: string[];
}) => {
  const response = await axiosInstance.post(
    `/decks/${deckId}/flashcards/bulk-remove`,
    { flashcardIds },
  );

  return response.data;
};

export const cloneDecks = async (deckIds: string[]) => {
  const response = await axiosInstance.post("/decks/clone", { deckIds });

  return response.data;
};
