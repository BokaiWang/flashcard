import PageHeader from "@/components/common/PageHeader";
import DeckDetailsContent from "@/components/deckDetailsPage/DeckDetailsContent";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeck } from "@/hooks/useDeck";
import { routes } from "@/routes.constants";
import { format } from "date-fns";
import {
  ArrowLeft,
  CalendarDays,
  Copy,
  Layers3,
  Pencil,
  Plus,
} from "lucide-react";
import { Link, useParams } from "react-router";

const DeckDetailsPage = () => {
  const { deckId = "" } = useParams();
  const { data: deck, isError, isPending } = useDeck(deckId);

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
        <div className="grid gap-5 p-4 pb-24 sm:p-6 lg:p-10">
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      ) : isError || !deck ? (
        <div className="p-4 pb-24 sm:p-6 lg:p-10">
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
            titleClassName="text-xl sm:text-2xl"
            titleTrailing={
              deck.ownerId ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                  aria-label="Rename deck"
                >
                  <Pencil className="size-4" />
                </Button>
              ) : undefined
            }
            description={
              <div className="grid gap-3">
                <p className="text-sm text-foreground/75 sm:text-base">
                  Practice, review, and track your progress through this deck.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                  <span className="inline-flex items-center gap-2">
                    <Layers3 className="size-4 text-primary" />
                    {(
                      deck.flashcards?.length ??
                      deck.flashcardCount ??
                      0
                    ).toLocaleString()}{" "}
                    cards
                  </span>
                  {deck.updatedAt && (
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="size-4 text-primary" />
                      Updated {format(new Date(deck.updatedAt), "MMM d, yyyy")}
                    </span>
                  )}
                  <Badge className="bg-primary/10 text-primary">
                    {deck.ownerId ? "My Deck" : "System Deck"}
                  </Badge>
                </div>
              </div>
            }
            actions={
              <>
                <Button
                  variant="outline"
                  className="h-11 rounded-xl px-5"
                  render={<Link to={routes.cardsPage} />}
                >
                  <Plus className="size-5" />
                  Add Cards
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 rounded-xl px-5"
                  title="Deck cloning is not supported by the current API"
                >
                  <Copy className="size-5" />
                  Clone Deck
                </Button>
              </>
            }
          />
          <div className="p-4 pb-24 sm:p-6 lg:p-10">
            <DeckDetailsContent deck={deck} />
          </div>
        </>
      )}
    </>
  );
};

export default DeckDetailsPage;
