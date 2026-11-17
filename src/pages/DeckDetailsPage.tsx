import PageHeader from "@/components/common/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDeck } from "@/hooks/useDeck";
import { routes } from "@/routes.constants";
import { LearningState } from "@/types";
import { ArrowLeft, BookOpen, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router";

const stateLabel = {
  [LearningState.UNKNOWN]: "Unknown",
  [LearningState.FAMILIAR]: "Familiar",
  [LearningState.MASTERED]: "Mastered",
};

const DeckDetailsPage = () => {
  const { deckId = "" } = useParams();
  const { data: deck, isError, isPending } = useDeck(deckId);
  const cards = deck?.flashcards ?? [];
  const masteredCount = cards.filter(
    (card) =>
      card.flashcardProgress?.learningState === LearningState.MASTERED,
  ).length;

  return (
    <>
      <PageHeader
        title={deck?.name ?? "Deck details"}
        description={
          <p className="text-muted-foreground">
            Browse the flashcards and learning progress in this deck.
          </p>
        }
      />
      <main className="grid gap-4 p-4 pb-24 sm:p-6 lg:p-10">
        <Button
          variant="ghost"
          className="w-fit"
          render={<Link to={routes.decksPage} />}
        >
          <ArrowLeft /> Back to decks
        </Button>

        {isPending ? (
          <div className="grid gap-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-80 w-full" />
          </div>
        ) : isError || !deck ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              This deck could not be loaded.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <Card size="sm">
                <CardContent className="flex-row items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-3 text-primary">
                    <BookOpen className="size-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">
                      {cards.length.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">Flashcards</p>
                  </div>
                </CardContent>
              </Card>
              <Card size="sm">
                <CardContent className="flex-row items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-3 text-primary">
                    <CheckCircle2 className="size-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">
                      {masteredCount.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">Mastered</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Flashcards</CardTitle>
              </CardHeader>
              <CardContent>
                {cards.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    This deck does not contain any flashcards yet.
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Word</TableHead>
                        <TableHead>Pronunciation</TableHead>
                        <TableHead>Meaning</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Progress</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cards.map((card) => {
                        const learningState =
                          card.flashcardProgress?.learningState ??
                          LearningState.UNKNOWN;

                        return (
                          <TableRow key={card.id}>
                            <TableCell className="font-semibold">
                              {card.word}
                            </TableCell>
                            <TableCell>{card.pronunciation}</TableCell>
                            <TableCell>{card.meaning}</TableCell>
                            <TableCell>{card.wordType}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  learningState === LearningState.MASTERED
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {stateLabel[learningState]}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </>
  );
};

export default DeckDetailsPage;
