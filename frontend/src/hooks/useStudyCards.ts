import { fetchStudyCards } from "@/apiServices/flashcard.apiServices";
import type { FlashcardType, Mode } from "@/types";
import { useQuery } from "@tanstack/react-query";

const useStudyCards = ({
  deckId,
  cardCount,
  mode,
  ratio,
  dueOnly,
  enabled = true,
}: {
  deckId: string;
  cardCount: number;
  mode: Mode;
  ratio?: number;
  dueOnly?: boolean;
  enabled?: boolean;
}) =>
  useQuery<FlashcardType[]>({
    queryKey: [deckId, "flashcards", cardCount, mode, ratio, dueOnly],
    queryFn: () =>
      fetchStudyCards({
        deckId,
        cardCount,
        mode,
        ratio,
        dueOnly,
      }),
    enabled,
  });

export default useStudyCards;
