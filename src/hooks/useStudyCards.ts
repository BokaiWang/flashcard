import { fetchStudyCards } from "@/apiServices/flashcard.apiServices";
import type { FlashcardType, Mode } from "@/types";
import { useQuery } from "@tanstack/react-query";

const useStudyCards = ({
  deckId,
  cardCount,
  mode,
  ratio,
  enabled = true,
}: {
  deckId: string;
  cardCount: number;
  mode: Mode;
  ratio?: number;
  enabled?: boolean;
}) =>
  useQuery<FlashcardType[]>({
    queryKey: [deckId, "flashcards", cardCount, mode, ratio],
    queryFn: () =>
      fetchStudyCards({
        deckId,
        cardCount,
        mode,
        ratio,
      }),
    enabled,
  });

export default useStudyCards;
