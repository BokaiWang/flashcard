import { fetchDecks } from "@/apiServices/deck.apiServices";
import type { DeckType } from "@/types";
import { useQuery } from "@tanstack/react-query";

const useDecks = (userId: string) =>
  useQuery<DeckType[]>({
    queryKey: ["deckData", userId],
    queryFn: () => fetchDecks(userId),
  });

export default useDecks;
