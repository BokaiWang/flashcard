import React from "react";
import { Button } from "../ui/button";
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
  const studyCardIndex = useStudySessionStore((state) => state.studyCardIndex);

  const onSelectState = (learningState: LearningState) => () => {
    setShouldReveal(false);
    updateStudyCardIndex(studyCardIndex + 1);
    updateStudyCardLearningState(learningState, cardId);
  };

  return (
    <div className="flex justify-between gap-2">
      {shouldReveal ? (
        <>
          <Button
            className={"flex-1 h-12 text-lg"}
            variant={"destructive"}
            onClick={onSelectState(LearningState.UNKNOWN)}
          >
            Unknown
          </Button>
          <Button
            className={"flex-1 h-12 text-lg"}
            variant={"outline"}
            onClick={onSelectState(LearningState.FAMILIAR)}
          >
            Familiar
          </Button>
          <Button
            className={"flex-1 h-12 text-lg"}
            onClick={onSelectState(LearningState.MASTERED)}
          >
            Mastered
          </Button>
        </>
      ) : (
        <Button
          onClick={() => setShouldReveal(true)}
          className={"w-full text-xl h-14"}
        >
          Reveal answer
        </Button>
      )}
    </div>
  );
};

export default CardControls;
