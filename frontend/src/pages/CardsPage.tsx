import PageHeader from "@/components/common/PageHeader";
import CardList from "@/components/cardsPage/CardList";
import useFlashcards from "@/hooks/useFlashcards";
import ContentContainer from "@/components/ContentContainer";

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
      <ContentContainer>
        <CardList
          flashcards={flashcards}
          isError={isError}
          isPending={isPending}
        />
      </ContentContainer>
    </>
  );
};

export default CardsPage;
