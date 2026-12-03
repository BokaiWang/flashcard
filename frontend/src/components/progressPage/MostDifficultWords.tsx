import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import useDashboard from "@/hooks/useDashboard";
import { routes } from "@/routes.constants";
import { LearningState } from "@/types";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const stateConfig = {
  [LearningState.NEW]: {
    label: "New",
    className: "bg-muted text-muted-foreground",
  },
  [LearningState.UNKNOWN]: {
    label: "Unknown",
    className: "bg-destructive/10 text-destructive",
  },
  [LearningState.FAMILIAR]: {
    label: "Familiar",
    className: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },
  [LearningState.MASTERED]: {
    label: "Mastered",
    className: "bg-primary/10 text-primary",
  },
} satisfies Record<LearningState, { label: string; className: string }>;

const MostDifficultWords = () => {
  const { data: dashboard, isError, isPending } = useDashboard();
  const words = dashboard?.mostDifficultWords ?? [];

  return (
    <Card className="min-w-0 w-full flex-1 [--card-spacing:--spacing(4)] md:[--card-spacing:--spacing(6)]">
      <CardHeader className="flex flex-row items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary md:size-11 md:rounded-xl">
          <AlertTriangle className="size-5 md:size-6" aria-hidden="true" />
        </div>
        <div className="grid gap-0.5">
          <CardTitle className="text-base font-semibold md:text-lg">
            Most difficult words
          </CardTitle>
          <CardDescription>Words you’re still struggling with</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="min-w-0 overflow-hidden">
        {isPending ? (
          <div className="grid gap-2">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-11 w-full" />
            ))}
          </div>
        ) : isError ? (
          <div className="flex min-h-36 items-center justify-center text-sm text-muted-foreground">
            Difficult words could not be loaded.
          </div>
        ) : words.length === 0 ? (
          <div className="flex min-h-36 items-center justify-center text-center text-sm text-muted-foreground">
            No difficult words yet. Keep studying to build your progress.
          </div>
        ) : (
          <div className="grid min-w-0 gap-4">
            <div className="min-w-0 divide-y">
              {words.map(
                ({
                  flashcardId,
                  word,
                  pronunciation,
                  meaning,
                  learningState,
                }) => {
                  const config = stateConfig[learningState];

                  return (
                    <div
                      key={flashcardId}
                      className="grid min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,1.2fr)_auto] items-center gap-2 py-3 first:pt-0 last:pb-0 md:gap-4"
                    >
                      <span className="truncate text-sm font-semibold md:text-base">
                        {word}
                      </span>
                      <span className="truncate text-xs md:text-sm">
                        {pronunciation}
                      </span>
                      <span className="truncate text-xs md:text-sm">
                        {meaning}
                      </span>
                      <Badge
                        variant="ghost"
                        size="sm"
                        className={config.className}
                      >
                        {config.label}
                      </Badge>
                    </div>
                  );
                },
              )}
            </div>
            <Link
              to={{ pathname: routes.cardsPage, search: "?view=difficult" }}
              className="inline-flex w-fit items-center gap-2 font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View all difficult words
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MostDifficultWords;
