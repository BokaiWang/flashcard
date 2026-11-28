import SessionFooter from "@/components/studySessionPage/SessionFooter";
import SessionProgress from "@/components/studySessionPage/SessionProgress";
import useStudySessionStore from "@/store/studySessionStore";
import { useState } from "react";
import LearningSession from "./LearningSession";

interface LearningSessionFlowProps {
  isFetching: boolean;
  cardCount: number;
}

const LearningSessionFlow = ({
  isFetching,
  cardCount,
}: LearningSessionFlowProps) => {
  const cardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const isSessionOver = useStudySessionStore((state) => state.isSessionOver);
  const updateCardIndex = useStudySessionStore(
    (state) => state.updateStudyCardIndex,
  );
  const [shouldReveal, setShouldReveal] = useState(false);

  const onPrevious = () => {
    updateCardIndex(cardIndex - 1);
    setShouldReveal(true);
  };

  return (
    <>
      <SessionProgress
        current={cardIndex + 1}
        total={cardCount}
        itemLabel="Card"
      />
      <LearningSession
        isFetching={isFetching}
        shouldReveal={shouldReveal}
        setShouldReveal={setShouldReveal}
      />
      <SessionFooter
        variant="learning"
        isFirstCard={cardIndex === 0}
        isSessionOver={isSessionOver}
        onPrevious={onPrevious}
      />
    </>
  );
};

export default LearningSessionFlow;
