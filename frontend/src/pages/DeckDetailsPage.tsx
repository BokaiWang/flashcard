import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import DeckDetailsContent from "@/components/deckDetailsPage/DeckDetailsContent";
import DeckDetailsHeaderActions from "@/components/deckDetailsPage/DeckDetailsHeaderActions";
import DeckDetailsHeaderDescription from "@/components/deckDetailsPage/DeckDetailsHeaderDescription";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeck } from "@/hooks/useDeck";
import { routes } from "@/routes.constants";
import { updateDeck } from "@/apiServices/deck.apiServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Pencil } from "lucide-react";
import { Link, useParams } from "react-router";
import ContentContainer from "@/components/ContentContainer";

const DeckDetailsPage = () => {
  const { deckId = "" } = useParams();
  const { data: deck, isError, isPending } = useDeck(deckId);
  usePageTitle(deck?.name ?? "Deck");
  const queryClient = useQueryClient();
  const { mutate: rename } = useMutation({
    mutationFn: (name: string) => updateDeck(deckId, name),
    onSuccess: (updatedDeck) => {
      queryClient.setQueryData(["deck", deckId], (current: typeof deck) => ({
        ...current,
        ...updatedDeck,
      }));
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });

  const renameDeck = () => {
    const name = window.prompt("Rename deck", deck?.name)?.trim();
    if (name && name !== deck?.name) rename(name);
  };

  return (
    <>
      <div className="flex items-center gap-3 px-4 py-3 md:px-6">
        <Link
          to={routes.decksPage}
          className={buttonVariants({
            variant: "outline",
            className: "-ml-2 rounded-lg px-2 text-base font-semibold",
          })}
          aria-label="Back to decks"
        >
          <ArrowLeft className="size-5" />
          Back to Decks
        </Link>
      </div>

      {isPending ? (
        <div className="grid gap-5 p-4 md:p-6 lg:p-10">
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      ) : isError || !deck ? (
        <div className="p-4 md:p-6 lg:p-10">
          <Card>
            <CardContent className="py-16 text-center text-muted-foreground">
              This deck could not be loaded.
            </CardContent>
          </Card>
        </div>
      ) : (
        <>
          <PageHeader
            title={deck.name}
            titleClassName="text-xl md:text-2xl"
            titleTrailing={
              deck.ownerId ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                  aria-label="Rename deck"
                  onClick={renameDeck}
                >
                  <Pencil className="size-4" />
                </Button>
              ) : undefined
            }
            description={<DeckDetailsHeaderDescription deck={deck} />}
            actions={<DeckDetailsHeaderActions deck={deck} />}
          />
          <ContentContainer>
            <DeckDetailsContent deck={deck} />
          </ContentContainer>
        </>
      )}
    </>
  );
};

export default DeckDetailsPage;
