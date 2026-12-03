import { Card, CardContent, CardFooter } from "../../ui/card";
import { Check } from "lucide-react";
import { Button } from "../../ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveProgresses } from "@/apiServices/progress.apiServices";
import { useNavigate } from "react-router";
import useStudySessionStore from "@/store/studySessionStore";
import useStudySettingsStore from "@/store/studySettingsStore";
import { routes } from "@/routes.constants";
import { Mode } from "@/types";

const SessionCompleteCard = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { deckId, mode, dueOnly } = useStudySettingsStore(
    (state) => state.studySettings,
  );
  const isDueReview = mode === Mode.REVIEW && dueOnly;
  const resultsPath = `${routes.studyPage}/results`;
  const { mutate: saveCardProgresses, isPending, isError } = useMutation({
    mutationFn: saveProgresses,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  const studyCardLearningStates = useStudySessionStore(
    (state) => state.studyCardLearningStates,
  );

  const studyCards = useStudySessionStore((state) => state.studyCards);

  const onCheckResults = () => {
    const progresses = Object.entries(studyCardLearningStates).map(
      ([cardId, learningState]) => ({ flashcardId: cardId, learningState }),
    );
    if (isDueReview) {
      saveCardProgresses(
        { deckId, progresses },
        { onSuccess: () => navigate(resultsPath) },
      );
    } else {
      saveCardProgresses({ deckId, progresses });
      navigate(resultsPath);
    }
  };

  return (
    <Card className="mt-5 flex min-h-100 flex-col bg-neutral-50">
      <CardContent className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
        {/* Completion icon */}
        <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-violet-100">
          <Check className="size-12 text-violet-600" />
        </div>

        {/* Completion message */}
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-2xl font-bold md:text-3xl">Session complete!</h2>
          <p className="rounded-full bg-violet-100 px-5 py-1 text-lg font-medium text-violet-600">
            お疲れ様でした！
          </p>
          <p className="max-w-md text-center text-sm text-muted-foreground md:text-base">
            You've finished all {studyCards.length} cards. Great work!
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col justify-center gap-2 pb-6">
        {isDueReview && isError && (
          <p role="alert" className="text-sm text-destructive">
            Couldn’t save your review. Select View Results to try again.
          </p>
        )}
        <Button
          onClick={onCheckResults}
          disabled={isDueReview && isPending}
          className="h-12 w-full max-w-xs text-base"
        >
          {isDueReview && isPending ? "Saving…" : "View Results"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SessionCompleteCard;
