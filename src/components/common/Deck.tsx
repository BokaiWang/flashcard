import { useEffect, useMemo, type FC } from "react";
import TestCard from "../test/TestCard";
import { LearningState, Mode, type Progress } from "@/types";
import { useNavigate } from "react-router";
import StudyCard from "../study/StudyCard";
import { routes } from "@/routes.constants";
import { isEmpty } from "lodash";
import { getStudyCards } from "@/helpers";
import useStudySettingsStore from "@/store/studySettingsStore";
import { useShallow } from "zustand/react/shallow";
import { studySettingsPropertySelector } from "@/selector/studySettings.selectors";
import NoTestCard from "../test/NoTestCard";
import useStudySessionStore from "@/store/studySessionStore";
import NoReviewCard from "../study/NoReviewCard";
import { Spinner } from "../ui/spinner";
import { useDeck } from "@/hooks/useDeck";
import { useMutation } from "@tanstack/react-query";
import { addProgresses } from "@/apiServices/progress.apiServices";
import useTestSession from "@/store/testSessionStore";
import { testSessionActionSelector } from "@/selector/testSession.selectors";

const Deck: FC = () => {
  const navigate = useNavigate();
  const { deckId, wordNumber, customWordNumber, mode } = useStudySettingsStore(
    useShallow(studySettingsPropertySelector),
  );
  const { isPending, isError, data: deckDetails } = useDeck(deckId);
  const updateStudyCards = useStudySessionStore(
    (state) => state.updateStudyCards,
  );
  const updateStudyCardIndex = useStudySessionStore(
    (state) => state.updateStudyCardIndex,
  );
  const updateLearningState = useStudySessionStore(
    (state) => state.updateLearningState,
  );
  const studyCardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const { updateCorrectAnswers } = useTestSession(
    useShallow(testSessionActionSelector),
  );

  const wordNumberToUse = !isEmpty(customWordNumber)
    ? customWordNumber
    : wordNumber;

  useEffect(() => {
    updateStudyCardIndex(0);
  }, []);

  const { flashcards = [] } = deckDetails ?? {};

  const studyCards = useMemo(() => {
    return getStudyCards(flashcards, Number(wordNumberToUse), mode);
  }, [flashcards, wordNumberToUse, mode]);

  const { mutate: addFlashcardProgresses } = useMutation({
    mutationFn: (progresses: Progress[]) => {
      return addProgresses(progresses);
    },
  });

  useEffect(() => {
    updateStudyCards(studyCards);
    if (mode === Mode.TEST) {
      updateCorrectAnswers(studyCards.map((card) => card.word));
    }
  }, [studyCards]);

  const isLastCard = studyCardIndex === studyCards.length - 1;
  const isFirstCard = studyCardIndex === 0;

  const goNext = () => {
    if (isLastCard) {
      navigate(routes.learningResultPage);
      addFlashcardProgresses(
        studyCards.map(({ id, ownerId }) => {
          return {
            learningState: LearningState.NEW,
            flashcardId: id,
            userId: ownerId ?? "guest",
          };
        }),
      );
    } else {
      updateStudyCardIndex(studyCardIndex + 1);
    }
  };

  const goPrevious = () => {
    updateStudyCardIndex(studyCardIndex - 1);
  };

  const onAnswerLearningState = (learningState: LearningState) => {
    if (!isLastCard) {
      updateLearningState(learningState);
      updateStudyCardIndex(studyCardIndex + 1);
    } else {
      navigate(routes.testResultPage);
    }
  };

  if (isPending) {
    return <Spinner />;
  }

  if (isError) {
    return "Failed to load the deck";
  }

  if (mode !== Mode.TEST) {
    if (isEmpty(studyCards)) {
      return <NoReviewCard deckName={deckDetails.name} />;
    } else {
      return (
        <StudyCard
          deckName={deckDetails.name}
          flashcard={studyCards[studyCardIndex]}
          goNext={goNext}
          goPrevious={goPrevious}
          isFirstCard={isFirstCard}
        />
      );
    }
  } else {
    if (isEmpty(studyCards)) {
      return <NoTestCard />;
    } else {
      return (
        <TestCard
          cardIndex={studyCardIndex}
          flashcard={studyCards[studyCardIndex]}
          onAnswerLearningState={onAnswerLearningState}
          isLastCard={isLastCard}
        />
      );
    }
  }
};

export default Deck;
