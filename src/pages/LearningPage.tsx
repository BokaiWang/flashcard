import PageContainer from "@/components/common/PageContainer";
import Deck from "@/components/common/Deck";
import { Progress } from "@/components/ui/progress";
import useStudyCardsStore from "@/store/studyCardsStore";
import { isEmpty } from "@/helpers";
import { useQuery } from "@tanstack/react-query";
import { fetchFlashcards } from "@/apiServices/flashcard.services";
import useStudySettings from "@/store/studySettingsStore";
import { useShallow } from "zustand/shallow";
import { studySettingsPropertySelector } from "@/selector/studySettings.selectors";
import type { Mode } from "@/types";

const LearningPage = () => {
  const { deckId, wordNumber, customWordNumber, mode } = useStudySettings(
    useShallow(studySettingsPropertySelector),
  );

  const numberToUse = wordNumber === "custom" ? customWordNumber : wordNumber;

  const {
    isPending,
    error,
    data: decks,
    isFetching,
  } = useQuery({
    queryKey: ["flashcards", "guest", deckId, numberToUse, mode],
    queryFn: () => fetchFlashcards("guest", deckId, numberToUse, mode as Mode),
  });

  const studyCardIndex = useStudyCardsStore((state) => state.studyCardIndex);
  const studyCards = useStudyCardsStore((state) => state.studyCards);
  const total = studyCards.length;
  const current = studyCardIndex + 1;
  const percentage = ((current / total) * 100).toFixed(1);

  return (
    <PageContainer>
      {!isEmpty(studyCards) && (
        <>
          <div className="w-full flex justify-between items-end">
            <p>{`${current}/${total}`}</p>
            <p>{percentage}%</p>
          </div>
          <Progress
            indicatorClassName="bg-amber-200 dark:bg-primary"
            value={Number(percentage)}
          />
        </>
      )}
      <Deck />
    </PageContainer>
  );
};

export default LearningPage;
