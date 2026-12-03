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
  const hasSessionCards = studyCards.length > 0;
  const isDueReview =
    studySettings.mode === Mode.REVIEW && studySettings.dueOnly;
  const {
    data,
    isError,
    isFetchedAfterMount,
    isFetching,
    isPaused,
    isSuccess,
    refetch,
  } = useStudyCards({
    ...studySettings,
    enabled: Boolean(studySettings.deckId) && !hasSessionCards,
  });
  const fetchedCards =
    !isDueReview || (isFetchedAfterMount && !isFetching)
      ? data
      : undefined;

  useEffect(() => {
    if (hasSessionCards || !isSuccess || !fetchedCards?.length) {
      return;
    }

    if (studySettings.mode === Mode.TEST) {
      initializeTestSession(fetchedCards);
    } else {
      updateStudyCards(fetchedCards);
    }
  }, [
    hasSessionCards,
    fetchedCards,
    initializeTestSession,
    isSuccess,
    studySettings.mode,
    updateStudyCards,
  ]);

  return {
    isLoadingSession:
      !hasSessionCards && (isFetching || (isSuccess && !!fetchedCards?.length)),
    isSessionLoadError: !hasSessionCards && !isFetching && (isError || isPaused),
    isFetching,
    retry: refetch,
    sessionCardCount: studyCards.length || fetchedCards?.length || 0,
    selectedDeckName: userDecks?.find(
      ({ id }) => id === studySettings.deckId,
    )?.name,
  };
};

export default useStudySessionCards;
