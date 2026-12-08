import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import CardList from "@/components/cardsPage/CardList";
import useFlashcards from "@/hooks/useFlashcards";
import ContentContainer from "@/components/ContentContainer";
import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/routes.constants";
import { Link, useSearchParams } from "react-router";

const CardsPage = () => {
  const { data: flashcards = [], isError, isPending } = useFlashcards();
  const [searchParams] = useSearchParams();
  const difficultOnly = searchParams.get("view") === "difficult";
  const title = difficultOnly ? "Difficult words" : "Cards";
  usePageTitle(title);

  return (
    <>
      <PageHeader
        title={title}
        description={
          <p className="text-muted-foreground">
            {difficultOnly
              ? "Words you missed on a test and haven’t mastered, ranked by most misses."
              : "Browse, search, and manage your flashcards."}
          </p>
        }
        actions={
          difficultOnly && (
            <Link
              to={routes.cardsPage}
              className={buttonVariants({ variant: "outline" })}
            >
              View all cards
            </Link>
          )
        }
      />
      <ContentContainer>
        <CardList
          key={difficultOnly ? "difficult" : "all"}
          flashcards={flashcards}
          difficultOnly={difficultOnly}
          isError={isError}
          isPending={isPending}
        />
      </ContentContainer>
    </>
  );
};

export default CardsPage;
