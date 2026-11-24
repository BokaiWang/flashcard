import useDecks from "@/hooks/useDecks";
import useStudyCards from "@/hooks/useStudyCards";
import useStudySessionStore from "@/store/studySessionStore";
import type { StudySettings } from "@/store/studySettingsStore";
import { Mode } from "@/types";
import { useEffect } from "react";

const useStudySessionCards = (studySettings: StudySettings) => {
  const studyCards = useStudySessionStore((state) => state.studyCards);
  const updateStudyCards = useStudySessionStore(
    (state) => state.updateStudyCards,
  );
  const initializeTestSession = useStudySessionStore(
    (state) => state.initializeTestSession,
  );
  const { data: userDecks } = useDecks();
  const {
    data: fetchedCards = [],
    isFetching,
    isSuccess,
  } = useStudyCards({ ...studySettings, enabled: studyCards.length === 0 });

  useEffect(() => {
    if (studyCards.length > 0 || !isSuccess || fetchedCards.length === 0) {
      return;
    }

    if (studySettings.mode === Mode.TEST) {
      initializeTestSession(fetchedCards);
    } else {
      updateStudyCards(fetchedCards);
    }
  }, [
    studyCards.length,
    fetchedCards,
    initializeTestSession,
    isSuccess,
    studySettings.mode,
    updateStudyCards,
  ]);

  return {
    isFetching,
    sessionCardCount: studyCards.length || fetchedCards.length,
    selectedDeckName: userDecks?.find(
      ({ id }) => id === studySettings.deckId,
    )?.name,
  };
};

export default useStudySessionCards;
