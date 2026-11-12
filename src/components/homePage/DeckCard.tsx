import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { buttonVariants } from "../ui/button";
import { getLastStudiedText, isEmpty } from "@/helpers";
import { isUndefined } from "lodash";
import { createSearchParams, Link } from "react-router";
import { routes } from "@/routes.constants";
import { Calendar, Clock } from "lucide-react";

interface Props {
  recentDecks?: {
    deckId: string;
    deckName: string;
    lastStudiedAt: Date;
    dueForReviewCount: number;
  }[];
}

const DeckCard = ({ recentDecks }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">Continue studying</CardTitle>
        <CardDescription>
          Select a deck to pick up where you left off
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        {!isUndefined(recentDecks) && !isEmpty(recentDecks) ? (
          recentDecks.map(
            ({ deckId, deckName, lastStudiedAt, dueForReviewCount }) => {
              const lastStudiedText = getLastStudiedText(lastStudiedAt);
              return (
                <div
                  key={deckId}
                  className="flex flex-col gap-3 border p-3 rounded-md"
                >
                  <div className="flex justify-between items-center">
                    <header className="font-semibold text-2xl">
                      {deckName}
                    </header>
                    <div>
                      <div className="flex gap-3">
                        <Calendar />
                        <p>{lastStudiedText}</p>
                      </div>
                      <div className="flex gap-3">
                        <Clock />
                        <p>{dueForReviewCount} due for review</p>
                      </div>
                    </div>
                  </div>
                  <Link
                    to={{
                      pathname: routes.studyPage,
                      search: createSearchParams({ deck: "deckId" }).toString(),
                    }}
                    className={buttonVariants({ variant: "default" })}
                  >
                    Configure study session
                  </Link>
                </div>
              );
            },
          )
        ) : (
          <p>You haven't started learning!</p>
        )}
      </CardContent>
    </Card>
  );
};

export default DeckCard;
