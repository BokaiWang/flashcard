import useStudySessionStore from "@/store/studySessionStore";
import { cn } from "cn";
import { Spinner } from "@/components/ui/spinner";
import { useMemo } from "react";
import { choiceLabels } from "@/data/studyPage.constants";
import { getChoices } from "@/data/studyPage.helpers";

interface TestSessionProps {
  isFetching: boolean;
}

const TestSession = ({ isFetching }: TestSessionProps) => {
  const cardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const cards = useStudySessionStore((state) => state.studyCards);
  const answers = useStudySessionStore((state) => state.testAnswers);
  const isSessionOver = useStudySessionStore((state) => state.isSessionOver);
  const updateTestAnswer = useStudySessionStore(
    (state) => state.updateTestAnswer,
  );

  const card = cards[cardIndex];
  const selectedAnswer = card ? answers[card.id] : undefined;
  const choicesByCard = useMemo(
    () =>
      Object.fromEntries(
        cards.map((sessionCard) => [
          sessionCard.id,
          getChoices(sessionCard, cards),
        ]),
      ),
    [cards],
  );
  const choices = card ? choicesByCard[card.id] : [];

  return (
    <div className="mx-auto mt-5 flex w-full max-w-5xl flex-col gap-5">
      <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border bg-card shadow-sm">
        {isFetching || !card ? (
          <div className="flex min-h-96 items-center justify-center">
            <Spinner className="size-10" />
          </div>
        ) : (
          <div className="flex min-h-112 flex-col">
            <div className="flex flex-1 flex-col items-center gap-8 p-5 md:p-8">
              <p className="rounded-full bg-violet-100 px-6 py-1.5 text-center text-sm font-semibold text-violet-950 md:text-base dark:bg-violet-900 dark:text-violet-100">
                Choose the best word to fill in the blank.
              </p>

              <p className="w-full text-center text-3xl font-semibold tracking-wide md:text-4xl">
                {card.cloze}
              </p>

              <div
                className="grid w-full grid-cols-1 gap-3 md:grid-cols-2"
                role="radiogroup"
                aria-label="Answer choices"
              >
                {choices.map((choice, index) => {
                  const isSelected = selectedAnswer === choice;

                  return (
                    <button
                      key={choice}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isSessionOver}
                      className={cn(
                        "flex min-h-14 items-center gap-4 rounded-xl border bg-background px-4 py-3 text-left text-lg font-semibold transition-colors hover:border-violet-400 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-violet-300 disabled:cursor-default dark:hover:bg-violet-950",
                        isSelected &&
                          "border-violet-500 bg-violet-50 ring-1 ring-violet-500 dark:bg-violet-950",
                      )}
                      onClick={() => updateTestAnswer(card.id, choice)}
                    >
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-base text-violet-950",
                          isSelected && "bg-primary text-primary-foreground",
                        )}
                      >
                        {choiceLabels[index]}
                      </span>
                      <span>{choice}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestSession;
