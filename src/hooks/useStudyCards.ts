import { fetchFlashcards } from "@/apiServices/flashcard.apiServices";
import type { FlashcardType, Mode } from "@/types";
import { useQuery } from "@tanstack/react-query";

const useStudyCards = ({
  deckId,
  cardCount,
  mode,
  ratio,
}: {
  deckId: string;
  cardCount: number;
  mode: Mode;
  ratio?: number;
}) =>
  useQuery<FlashcardType[]>({
    queryKey: [deckId, "flashcards", cardCount, mode, ratio],
    queryFn: () =>
      fetchFlashcards({
        deckId,
        cardCount,
        mode,
        ratio,
      }),
  });

export default useStudyCards;
