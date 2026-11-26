import PageHeader from "@/components/common/PageHeader";
import CardList from "@/components/cardsPage/CardList";
import {
  createFlashcard,
  deleteFlashcard,
  deleteManyFlashcards,
  updateFlashcard,
} from "@/apiServices/flashcard.apiServices";
import useFlashcards from "@/hooks/useFlashcards";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CardsPage = () => {
  const queryClient = useQueryClient();
  const { data: flashcards = [], isError, isPending } = useFlashcards();
  const refreshCards = () => {
    void queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
  };
  const { mutate: deleteCards } = useMutation({
    mutationFn: deleteManyFlashcards,
    onSuccess: refreshCards,
  });
  const { mutate: deleteCard } = useMutation({
    mutationFn: deleteFlashcard,
    onSuccess: refreshCards,
  });
  const { mutate: createCard } = useMutation({
    mutationFn: createFlashcard,
    onSuccess: refreshCards,
  });
  const { mutate: updateCard } = useMutation({
    mutationFn: updateFlashcard,
    onSuccess: refreshCards,
  });

  return (
    <>
      <PageHeader
        title="Cards"
        description={
          <p className="text-muted-foreground">
            Browse, search, and manage your flashcards.
          </p>
        }
      />
      <div className="p-4 md:p-6 lg:p-10">
        <CardList
          context="library"
          flashcards={flashcards}
          isError={isError}
          isPending={isPending}
          bulkAction={{
            label: "Delete",
            onAction: (cardIds, clearSelection) => {
              deleteCards(cardIds);
              clearSelection();
            },
          }}
          onCreate={createCard}
          onSave={(cardId, flashcard) => updateCard({ cardId, flashcard })}
          onDelete={deleteCard}
        />
      </div>
    </>
  );
};

export default CardsPage;
