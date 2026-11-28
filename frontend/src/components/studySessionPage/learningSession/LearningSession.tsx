import type { Dispatch, SetStateAction } from "react";
import useStudySessionStore from "@/store/studySessionStore";
import CardControls from "./CardControls";
import SessionCompleteCard from "./SessionCompleteCard";
import StudyCard from "./StudyCard";

interface LearningSessionProps {
  isFetching: boolean;
  shouldReveal: boolean;
  setShouldReveal: Dispatch<SetStateAction<boolean>>;
}

const LearningSession = ({
  isFetching,
  shouldReveal,
  setShouldReveal,
}: LearningSessionProps) => {
  const cardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const cards = useStudySessionStore((state) => state.studyCards);
  const isSessionOver = useStudySessionStore((state) => state.isSessionOver);

  const card = cards[cardIndex];

  return (
    <div className="flex flex-col gap-6 md:mx-30">
      {isSessionOver ? (
        <SessionCompleteCard />
      ) : (
        <>
          <StudyCard
            isFetching={isFetching}
            shouldReveal={shouldReveal}
            word={card?.word}
            pronunciation={card?.pronunciation}
            pitchAccent={card?.pitchAccent}
            wordType={card?.wordType}
            meaning={card?.meaning}
            example={card?.example ?? ""}
          />
          <CardControls
            cardId={card?.id}
            shouldReveal={shouldReveal}
            setShouldReveal={setShouldReveal}
          />
        </>
      )}
    </div>
  );
};

export default LearningSession;
