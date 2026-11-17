import PageHeader from "@/components/common/PageHeader";
import DeckList from "@/components/decksPage/DeckList";

const DecksPage = () => {
  return (
    <>
      <PageHeader
        title="Decks"
        description={
          <p className="text-muted-foreground">
            Browse all decks, including system-provided and your own decks.
          </p>
        }
      />
      <div className="p-4 pb-24 sm:p-6 lg:p-10">
        <DeckList />
      </div>
    </>
  );
};

export default DecksPage;
