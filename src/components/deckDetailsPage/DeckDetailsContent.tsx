import { removeFlashcardsFromDeck } from "@/apiServices/deck.apiServices";
import CardList from "@/components/cardsPage/CardList";
import LoadingDialog from "@/components/common/LoadingDialog";
import { toast } from "@/components/ui/toast";
import type { DeckType } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface DeckDetailsContentProps {
  deck: DeckType;
}

const DeckDetailsContent = ({ deck }: DeckDetailsContentProps) => {
  const queryClient = useQueryClient();
  const { mutate: removeCardsFromDeck, isPending: isRemovingCards } =
    useMutation({
      mutationFn: removeFlashcardsFromDeck,
      onSuccess: async (_, { deckId }) => {
        await queryClient.invalidateQueries({ queryKey: ["deck", deckId] });
      },
      onError: () =>
        toast.add({
          type: "error",
          title: "Failed",
          description: "Couldn't remove the selected cards. Please try again.",
        }),
    });

  return (
    <section>
      <LoadingDialog open={isRemovingCards} message="Removing cards…" />
      <CardList
        key={deck.id}
        context="deck"
        flashcards={deck.flashcards ?? []}
        bulkAction={{
          label: "Remove from Deck",
          isPending: isRemovingCards,
          onAction: (flashcardIds, clearSelection) => {
            removeCardsFromDeck(
              { deckId: deck.id, flashcardIds },
              { onSuccess: clearSelection },
            );
          },
        }}
      />
    </section>
  );
};

export default DeckDetailsContent;
