import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import ContentContainer from "@/components/ContentContainer";
import DeckList from "@/components/decksPage/DeckList";

const DecksPage = () => {
  usePageTitle("Decks");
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
      <ContentContainer>
        <DeckList />
      </ContentContainer>
    </>
  );
};

export default DecksPage;
