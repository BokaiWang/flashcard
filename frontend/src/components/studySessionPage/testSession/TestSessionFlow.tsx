import SessionFooter from "@/components/studySessionPage/SessionFooter";
import SessionProgress from "@/components/studySessionPage/SessionProgress";
import { getTestResults } from "@/data/studyPage.helpers";
import useStudySessionStore from "@/store/studySessionStore";
import TestResultsScreen from "./TestResultsScreen";
import TestSessionScreen from "./TestSessionScreen";
import TestSubmissionScreen from "./TestSubmissionScreen";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveTestResults as saveTestResultsApi } from "../../../apiServices/progress.apiServices";
import { toast } from "@/components/ui/toast";

interface TestSessionFlowProps {
  isFetching: boolean;
  questionCount: number;
  onLeaveSession: () => void;
}

const TestSessionFlow = ({
  isFetching,
  questionCount,
  onLeaveSession,
}: TestSessionFlowProps) => {
  const cardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const cards = useStudySessionStore((state) => state.studyCards);
  const answers = useStudySessionStore((state) => state.testAnswers);
  const correctAnswers = useStudySessionStore(
    (state) => state.testCorrectAnswers,
  );
  const testPhase = useStudySessionStore((state) => state.testPhase);
  const updateCardIndex = useStudySessionStore(
    (state) => state.updateStudyCardIndex,
  );
  const updateTestPhase = useStudySessionStore(
    (state) => state.updateTestPhase,
  );
  const updateTestResults = useStudySessionStore(
    (state) => state.updateTestResults,
  );

  const queryClient = useQueryClient();
  const { mutate: saveTestResults, isPending } = useMutation({
    mutationFn: saveTestResultsApi,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      void queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
      updateTestPhase("results");
    },
    onError: () =>
      toast.add({
        type: "error",
        title: "Results not submitted",
        description: "We couldn't submit your results. Please try again.",
      }),
  });

  const card = cards[cardIndex];
  const isLastCard = cardIndex + 1 === cards.length;
  const hasSelectedAnswer = Boolean(card && answers[card.id]);

  const onNext = () => {
    if (!hasSelectedAnswer) return;

    if (isLastCard) {
      updateTestPhase("submission");
      return;
    }

    updateCardIndex(cardIndex + 1);
  };

  const onSubmitAnswers = () => {
    const results = getTestResults(cards, answers, correctAnswers);
    const payload = results.map(({ id, isCorrect }) => ({
      flashcardId: id,
      isCorrect,
    }));
    updateTestResults(results);
    saveTestResults(payload);
  };

  if (testPhase === "results") {
    return <TestResultsScreen onBackToStudy={onLeaveSession} />;
  }

  if (testPhase === "submission") {
    return (
      <>
        <TestSubmissionScreen questionCount={questionCount} />
        <SessionFooter
          variant="submission"
          isSubmitting={isPending}
          onReviewQuestions={() => updateTestPhase("questions")}
          onSubmitAnswers={onSubmitAnswers}
        />
      </>
    );
  }

  return (
    <>
      <SessionProgress
        current={cardIndex + 1}
        total={questionCount}
        itemLabel="Question"
      />
      <TestSessionScreen isFetching={isFetching} />
      <SessionFooter
        variant="test"
        isFirstCard={cardIndex === 0}
        isLastCard={isLastCard}
        hasSelectedAnswer={hasSelectedAnswer}
        onPrevious={() => updateCardIndex(cardIndex - 1)}
        onNext={onNext}
      />
    </>
  );
};

export default TestSessionFlow;
