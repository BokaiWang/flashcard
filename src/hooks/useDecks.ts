import { fetchDecks } from "@/apiServices/deck.apiServices";
import type { DeckType } from "@/types";
import { useQuery } from "@tanstack/react-query";
import useCurrentUser from "./useCurrentUser";

const useDecks = () => {
  const { data: user } = useCurrentUser();

  return useQuery<DeckType[]>({
    queryKey: ["deckData", user?.id ?? "guest"],
    queryFn: () => fetchDecks(),
  });
};

export default useDecks;
