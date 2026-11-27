import PageHeader from "@/components/common/PageHeader";
import CardList from "@/components/cardsPage/CardList";
import useFlashcards from "@/hooks/useFlashcards";

const CardsPage = () => {
  const { data: flashcards = [], isError, isPending } = useFlashcards();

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
        />
      </div>
    </>
  );
};

export default CardsPage;
