import { fetchDeckDetails } from "@/apiServices/deck.apiServices";
import { useQuery } from "@tanstack/react-query";

export const useDeck = (deckId: string) =>
  useQuery({
    queryKey: ["deck", deckId],
    queryFn: () => fetchDeckDetails(deckId),
    enabled: Boolean(deckId),
  });
