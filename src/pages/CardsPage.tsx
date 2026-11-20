import PageHeader from "@/components/common/PageHeader";
import CardList from "@/components/cardsPage/CardList";

const CardsPage = () => {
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
      <div className="p-4 pb-28 md:p-6 lg:p-10">
        <CardList />
      </div>
    </>
  );
};

export default CardsPage;
