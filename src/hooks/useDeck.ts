import { fetchDeckDetails } from "@/apiServices/deck.apiServices";
import { useQuery } from "@tanstack/react-query";

export const useDeck = (deckId: string) =>
  useQuery({
    queryKey: [deckId],
    queryFn: () => fetchDeckDetails(deckId),
  });
