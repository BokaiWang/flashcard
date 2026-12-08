import { removeFlashcardsFromDeck } from "@/apiServices/deck.apiServices";
import {
  cloneFlashcards,
  deleteManyFlashcards,
} from "@/apiServices/flashcard.apiServices";
import { toast } from "@/components/ui/toast";
import { getCardListBulkActions } from "@/data/cardsPage.helpers";
import { getDeckCardListBulkActions } from "@/data/decksPage.helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useCardBulkActions = (
  deckId: string | undefined,
  selectedIds: ReadonlySet<string>,
  clearSelection: () => void,
) => {
  const isDeck = deckId !== undefined;
  const queryClient = useQueryClient();
  const { mutate: deleteCards, isPending: isDeletingCards } = useMutation({
    mutationFn: deleteManyFlashcards,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
      clearSelection();
    },
  });
  const { mutate: cloneCards, isPending: isCloningCards } = useMutation({
    mutationFn: cloneFlashcards,
    onSuccess: async ({ clones, unavailableFlashcardIds }) => {
      clearSelection();
      const clonedCount = clones.length;
      const unavailableCount = unavailableFlashcardIds.length;
      if (clonedCount === 0) {
        toast.add({
          type: "error",
          description: "None of the selected cards were available to clone.",
        });
        return;
      }

      await queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
      toast.add({
        type: "success",
        description:
          unavailableCount > 0
            ? `Cloned ${clonedCount} of ${clonedCount + unavailableCount} selected cards. The remaining cards were unavailable.`
            : `${clonedCount} ${clonedCount === 1 ? "card" : "cards"} cloned.`,
      });
    },
    onError: () =>
      toast.add({
        type: "error",
        description: "Couldn't clone the selected cards. Please try again.",
      }),
  });
  const { mutate: removeCardsFromDeck, isPending: isRemovingCards } =
    useMutation({
      mutationFn: removeFlashcardsFromDeck,
      onSuccess: (_, { deckId }) => {
        queryClient.invalidateQueries({ queryKey: ["deck", deckId] });
        clearSelection();
      },
      onError: () =>
        toast.add({
          type: "error",
          title: "Failed",
          description: "Couldn't remove the selected cards. Please try again.",
        }),
    });

  const isLibraryActionPending = isCloningCards || isDeletingCards;
  const bulkActions = isDeck
    ? getDeckCardListBulkActions({
        remove: () => {
          removeCardsFromDeck({
            deckId,
            flashcardIds: [...selectedIds],
          });
        },
      })
    : getCardListBulkActions({
        cloneCards: () => {
          if (!isLibraryActionPending) cloneCards([...selectedIds]);
        },
        deleteCards: () => {
          if (!isLibraryActionPending) deleteCards([...selectedIds]);
        },
      });

  return {
    bulkActions,
    isPending: isDeck ? isRemovingCards : isLibraryActionPending,
    isCloningCards,
  };
};

export default useCardBulkActions;
