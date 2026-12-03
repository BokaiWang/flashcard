import { Card, CardContent, CardFooter } from "../../ui/card";
import { Check } from "lucide-react";
import { Button } from "../../ui/button";
import { useMutation } from "@tanstack/react-query";
import { saveProgresses } from "@/apiServices/progress.apiServices";
import { useNavigate } from "react-router";
import useStudySessionStore from "@/store/studySessionStore";
import useStudySettingsStore from "@/store/studySettingsStore";
import { routes } from "@/routes.constants";

const SessionCompleteCard = () => {
  const { mutate: saveCardProgresses } = useMutation({
    mutationFn: saveProgresses,
  });
  const navigate = useNavigate();
  const deckId = useStudySettingsStore((state) => state.studySettings.deckId);

  const studyCardLearningStates = useStudySessionStore(
    (state) => state.studyCardLearningStates,
  );

  const studyCards = useStudySessionStore((state) => state.studyCards);

  const onCheckResults = () => {
    const progresses = Object.entries(studyCardLearningStates).map(
      ([cardId, learningState]) => ({ flashcardId: cardId, learningState }),
    );
    saveCardProgresses({ deckId, progresses });
    navigate(`${routes.studyPage}/results`);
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
      <CardFooter className="flex justify-center pb-6">
        <Button
          onClick={onCheckResults}
          className="h-12 w-full max-w-xs text-base"
        >
          View Results
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SessionCompleteCard;
