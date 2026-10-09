import { useEffect, useMemo, type FC } from "react";
import TestCard from "../test/TestCard";
import { Mode } from "@/types";
import { useNavigate } from "react-router";
import StudyCard from "../study/StudyCard";
import { Router } from "@/routes.constants";
import { isEmpty } from "lodash";
import { getStudyCards } from "@/helpers";
import useStudySettings from "@/store/studySettingsStore";
import { useShallow } from "zustand/react/shallow";
import { studySettingsPropertySelector } from "@/selector/studySettings.selectors";
import NoTestCard from "../test/NoTestCard";
import useStudyCardsStore from "@/store/studyCardsStore";
import NoReviewCard from "../study/NoReviewCard";
import { Spinner } from "../ui/spinner";
import { useDeck } from "@/hooks/useDeck";

const Deck: FC = () => {
  const navigate = useNavigate();
  const { deckId, wordNumber, customWordNumber, mode } = useStudySettings(
    useShallow(studySettingsPropertySelector),
  );
  const { isPending, isError, data: deckDetails, isFetching } = useDeck(deckId);
  const updateStudyCards = useStudyCardsStore(
    (state) => state.updateStudyCards,
  );
  const updateStudyCardIndex = useStudyCardsStore(
    (state) => state.updateStudyCardIndex,
  );
  const studyCardIndex = useStudyCardsStore((state) => state.studyCardIndex);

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

  useEffect(() => {
    updateStudyCards(studyCards);
  }, [studyCards, updateStudyCards]);

  const isLastCard = studyCardIndex === studyCards.length - 1;
  const isFirstCard = studyCardIndex === 0;

  const goNext = () => {
    if (isLastCard) {
      navigate(Router.learningResultPage);
    } else {
      updateStudyCardIndex(studyCardIndex + 1);
    }
  };

  const goPrevious = () => {
    updateStudyCardIndex(studyCardIndex - 1);
  };

  const onAnswerLearningState = () => {
    if (!isLastCard) {
      updateStudyCardIndex(studyCardIndex + 1);
    } else {
      navigate(Router.testResultPage);
    }
  };

  if (isPending || isFetching || isError) {
    return <Spinner />;
  }

  if (mode !== Mode.TEST) {
    if (isEmpty(studyCards)) {
      return <NoReviewCard />;
    } else {
      return (
        <StudyCard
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
