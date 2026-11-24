import SessionFooter from "@/components/studySessionPage/SessionFooter";
import SessionProgress from "@/components/studySessionPage/SessionProgress";
import { getTestResults } from "@/data/studyPage.helpers";
import useStudySessionStore from "@/store/studySessionStore";
import TestResultsScreen from "./TestResultsScreen";
import TestSessionScreen from "./TestSessionScreen";
import TestSubmissionScreen from "./TestSubmissionScreen";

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
    updateTestResults(getTestResults(cards, answers, correctAnswers));
    updateTestPhase("results");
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
