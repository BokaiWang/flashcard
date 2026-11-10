import PageHeader from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import useStudyCards from "@/hooks/useStudyCards";
import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import useStudySettingsStore from "@/store/studySettingsStore";
import StudyCard from "@/components/studySessionPage/StudyCard";
import useStudySessionStore from "@/store/studySessionStore";
import useDecks from "@/hooks/useDecks";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import CardControls from "@/components/studySessionPage/CardControls";
import SessionCompleteCard from "@/components/studySessionPage/SessionCompleteCard";
import { useNavigate } from "react-router";
import { routes } from "@/routes.constants";

const StudySessionPage = () => {
  const navigate = useNavigate();
  const studySettings = useStudySettingsStore((state) => state.studySettings);
  const cardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const studyCards = useStudySessionStore((state) => state.studyCards);
  const isSessionOver = useStudySessionStore((state) => state.isSessionOver);
  const updateCardIndex = useStudySessionStore(
    (state) => state.updateStudyCardIndex,
  );
  const updateStudyCards = useStudySessionStore(
    (state) => state.updateStudyCards,
  );
  const resetStudySession = useStudySessionStore(
    (state) => state.resetStudySession,
  );

  const { data: userDecks } = useDecks();
  const selectedDeckDetails = userDecks?.find(
    ({ id }) => id === studySettings.deckId,
  );
  const {
    data: fetchedCards = [],
    isFetching,
    isSuccess,
  } = useStudyCards({ ...studySettings, enabled: studyCards.length === 0 });
  const card = studyCards?.[cardIndex] ?? {};
  const [shouldReveal, setShouldReveal] = useState(false);

  const onPreviousClick = () => {
    updateCardIndex(cardIndex - 1);
    setShouldReveal(true);
  };

  const onExit = () => {
    resetStudySession();
    navigate(routes.studyPage);
  };

  useEffect(() => {
    if (studyCards.length === 0 && isSuccess && fetchedCards?.length) {
      updateStudyCards(fetchedCards);
    }
  }, [studyCards.length, fetchedCards, updateStudyCards, isSuccess]);

  const cardNumber = cardIndex + 1;
  const progress = Math.floor((cardNumber / studyCards.length) * 100);

  const isFirstCard = cardIndex === 0;

  return (
    <>
      <PageHeader
        title="Study session"
        japaneseTitle="勉強しています!"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{selectedDeckDetails?.name}</span>
            <span aria-hidden="true">•</span>
            <span>{ModeValueTitleMap.get(studySettings.mode)}</span>
            <span aria-hidden="true">•</span>
            <span>{fetchedCards.length} cards</span>
          </div>
        }
        rightAction={{
          actionIcon: LogOut,
          actionTitle: "Exit session",
          onClick: onExit,
        }}
      />
      <div className="p-6">
        <div className="flex flex-col gap-3 border p-3 rounded-md bg-neutral-50">
          <Progress className={"flex justify-between"} value={progress}>
            <ProgressLabel className={"text-lg"}>
              Card {cardIndex + 1} of {fetchedCards.length}
            </ProgressLabel>
            <div>
              <ProgressValue />
            </div>
          </Progress>
        </div>
        <div className="flex flex-col gap-6 md:mx-30">
          {isSessionOver ? (
            <SessionCompleteCard />
          ) : (
            <>
              <StudyCard
                isFetching={isFetching}
                shouldReveal={shouldReveal}
                word={card.word}
                pronunciation={card.pronunciation}
                pitchAccent={card.pitchAccent}
                wordType={card.wordType}
                meaning={card.meaning}
                example={card.example!}
              />
              <CardControls
                cardId={card.id}
                shouldReveal={shouldReveal}
                setShouldReveal={setShouldReveal}
              />
            </>
          )}
        </div>
        <div className="flex justify-between items-center mt-3">
          <Button
            disabled={isFirstCard}
            variant={"outline"}
            className={"text-lg h-12"}
            onClick={onPreviousClick}
          >
            Previous
          </Button>
          {!isSessionOver && (
            <p className={"text-sm text-muted-foreground"}>
              Select one to continue
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default StudySessionPage;
