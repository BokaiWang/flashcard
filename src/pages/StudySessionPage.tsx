import PageHeader from "@/components/common/PageHeader";
import useStudyCards from "@/hooks/useStudyCards";
import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import useStudySettingsStore from "@/store/studySettingsStore";
import useStudySessionStore from "@/store/studySessionStore";
import useDecks from "@/hooks/useDecks";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import { useNavigate } from "react-router";
import { routes } from "@/routes.constants";
import { Mode } from "@/types";
import TestSession from "@/components/studySessionPage/TestSession";
import LearningSession from "@/components/studySessionPage/LearningSession";
import SessionFooter from "@/components/studySessionPage/SessionFooter";
import SessionProgress from "@/components/studySessionPage/SessionProgress";
import TestSubmission from "@/components/studySessionPage/TestSubmission";

const StudySessionPage = () => {
  const navigate = useNavigate();
  const studySettings = useStudySettingsStore((state) => state.studySettings);
  const isTestMode = studySettings.mode === Mode.TEST;
  const cardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const studyCards = useStudySessionStore((state) => state.studyCards);
  const testAnswers = useStudySessionStore((state) => state.testAnswers);
  const isSessionOver = useStudySessionStore((state) => state.isSessionOver);
  const updateCardIndex = useStudySessionStore(
    (state) => state.updateStudyCardIndex,
  );
  const updateIsSessionOver = useStudySessionStore(
    (state) => state.updateIsSessionOver,
  );
  const updateStudyCards = useStudySessionStore(
    (state) => state.updateStudyCards,
  );
  const initializeTestSession = useStudySessionStore(
    (state) => state.initializeTestSession,
  );
  const resetStudySession = useStudySessionStore(
    (state) => state.resetStudySession,
  );
  const [shouldReveal, setShouldReveal] = useState(false);

  const { data: userDecks } = useDecks();
  const selectedDeckDetails = userDecks?.find(
    ({ id }) => id === studySettings.deckId,
  );
  const {
    data: fetchedCards = [],
    isFetching,
    isSuccess,
  } = useStudyCards({ ...studySettings, enabled: studyCards.length === 0 });

  const onExit = () => {
    resetStudySession();
    navigate(routes.studyPage);
  };

  useEffect(() => {
    if (studyCards.length === 0 && isSuccess && fetchedCards?.length) {
      if (isTestMode) {
        initializeTestSession(fetchedCards);
      } else {
        updateStudyCards(fetchedCards);
      }
    }
  }, [
    studyCards.length,
    fetchedCards,
    initializeTestSession,
    isSuccess,
    isTestMode,
    updateStudyCards,
  ]);

  const cardNumber = cardIndex + 1;
  const sessionCardCount = studyCards.length || fetchedCards.length;
  const card = studyCards[cardIndex];
  const selectedTestAnswer = card ? testAnswers[card.id] : undefined;
  const isLastCard = cardIndex + 1 === studyCards.length;

  const onPreviousClick = () => {
    updateCardIndex(cardIndex - 1);
    if (!isTestMode) setShouldReveal(true);
  };

  const onNextClick = () => {
    if (!selectedTestAnswer) return;

    if (isLastCard) {
      updateIsSessionOver(true);
      return;
    }

    updateCardIndex(cardIndex + 1);
  };

  const onReviewQuestions = () => {
    updateIsSessionOver(false);
  };

  return (
    <>
      <PageHeader
        title={isTestMode ? "Test session" : "Study session"}
        japaneseTitle="勉強しています!"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{selectedDeckDetails?.name}</span>
            <span aria-hidden="true">•</span>
            <span>{ModeValueTitleMap.get(studySettings.mode)}</span>
            <span aria-hidden="true">•</span>
            <span>
              {sessionCardCount} {isTestMode ? "Questions" : "cards"}
            </span>
          </div>
        }
        rightAction={{
          actionIcon: LogOut,
          actionTitle: "Exit session",
          onClick: onExit,
        }}
      />
      <div className="p-6">
        {isTestMode && isSessionOver ? (
          <TestSubmission questionCount={sessionCardCount} />
        ) : (
          <>
            <SessionProgress
              current={cardNumber}
              total={sessionCardCount}
              itemLabel={isTestMode ? "Question" : "Card"}
            />
            {isTestMode ? (
              <TestSession isFetching={isFetching} />
            ) : (
              <LearningSession
                isFetching={isFetching}
                shouldReveal={shouldReveal}
                setShouldReveal={setShouldReveal}
              />
            )}
          </>
        )}
        {isTestMode && isSessionOver ? (
          <SessionFooter
            variant="submission"
            onReviewQuestions={onReviewQuestions}
          />
        ) : isTestMode ? (
          <SessionFooter
            variant="test"
            isFirstCard={cardIndex === 0}
            isLastCard={isLastCard}
            hasSelectedAnswer={Boolean(selectedTestAnswer)}
            onPrevious={onPreviousClick}
            onNext={onNextClick}
          />
        ) : (
          <SessionFooter
            variant="learning"
            isFirstCard={cardIndex === 0}
            isSessionOver={isSessionOver}
            onPrevious={onPreviousClick}
          />
        )}
      </div>
    </>
  );
};

export default StudySessionPage;
