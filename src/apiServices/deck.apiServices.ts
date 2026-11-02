import axiosInstance from "./apiInstance";
import type { DeckType } from "@/types";

export const fetchDecks = async () => {
  const response = await axiosInstance.get<DeckType[]>(`/decks`);
  return response.data;
};

export const fetchDeckDetails = async (deckId: string) => {
  const response = await axiosInstance.get<DeckType>(`/decks/${deckId}`);
  return response.data;
};
