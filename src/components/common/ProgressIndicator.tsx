import React from "react";
import { Progress } from "@/components/ui/progress";
import useStudyCardsStore from "@/store/studyCardsStore";
import { isEmpty } from "@/helpers";

const ProgressIndicator = () => {
  const studyCardIndex = useStudyCardsStore((state) => state.studyCardIndex);
  const studyCards = useStudyCardsStore((state) => state.studyCards);
  const total = studyCards.length;
  const current = studyCardIndex + 1;
  const percentage = ((current / total) * 100).toFixed(1);

  return (
    !isEmpty(studyCards) && (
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
    )
  );
};

export default ProgressIndicator;
