import { useQuery } from "@tanstack/react-query";
import useCurrentUser from "./useCurrentUser";
import { fetchFlashcards } from "@/apiServices/flashcard.apiServices";

const useFlashcards = () => {
  const { data: user } = useCurrentUser();
  return useQuery({
    queryKey: ["flashcardsData", user?.id ?? "guest"],
    queryFn: fetchFlashcards,
  });
};

export default useFlashcards;
