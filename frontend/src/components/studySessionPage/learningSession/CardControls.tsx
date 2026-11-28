import React, { Fragment } from "react";
import { Button } from "../../ui/button";
import useStudySessionStore from "@/store/studySessionStore";
import { LearningState } from "@/types";

interface Props {
  shouldReveal: boolean;
  setShouldReveal: React.Dispatch<React.SetStateAction<boolean>>;
  cardId: string;
}

const CardControls = ({ shouldReveal, setShouldReveal, cardId }: Props) => {
  const updateStudyCardLearningState = useStudySessionStore(
    (state) => state.updateStudyCardLearningState,
  );
  const updateStudyCardIndex = useStudySessionStore(
    (state) => state.updateStudyCardIndex,
  );
  const updateIsSessionOver = useStudySessionStore(
    (state) => state.updateIsSessionOver,
  );
  const studyCardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const studyCards = useStudySessionStore((state) => state.studyCards);

  const isLastCard = studyCardIndex + 1 === studyCards.length;

  const onSelectState = (learningState: LearningState) => () => {
    setShouldReveal(false);
    if (!isLastCard) {
      updateStudyCardIndex(studyCardIndex + 1);
    } else {
      updateIsSessionOver(true);
    }
    updateStudyCardLearningState(learningState, cardId);
  };

  return (
    <div className="flex justify-between gap-2">
      {shouldReveal ? (
        <Fragment key="revealed">
          <Button
            className={"flex-1 h-14 text-lg"}
            variant={"destructive"}
            onClick={onSelectState(LearningState.UNKNOWN)}
          >
            Unknown
          </Button>
          <Button
            className={"flex-1 h-14 text-lg"}
            variant={"outline"}
            onClick={onSelectState(LearningState.FAMILIAR)}
          >
            Familiar
          </Button>
          <Button
            className={"flex-1 h-14 text-lg"}
            onClick={onSelectState(LearningState.MASTERED)}
          >
            Mastered
          </Button>
        </Fragment>
      ) : (
        <Fragment key="hidden">
          <Button
            onClick={() => setShouldReveal(true)}
            className={"w-full text-xl h-14"}
          >
            Reveal answer
          </Button>
        </Fragment>
      )}
    </div>
  );
};

export default CardControls;
