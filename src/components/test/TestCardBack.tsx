import { type FC, type PropsWithChildren } from "react";
import type { LearningState, FlashcardType } from "@/types";
import TestCardControls from "./TestCardControls";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from "@/components/ui/card";
import useStudySettingsStore from "@/store/studySettingsStore";
import { useShallow } from "zustand/react/shallow";
import { studySettingsPropertySelector } from "@/selector/studySettings.selectors";
import { useDeck } from "@/hooks/useDeck";
import FlashcardContent from "../common/FlashcardContent";
import FlashcardHeader from "../common/FlashcardHeader";

interface Props {
  flashcard: FlashcardType;
  onAnswerLearningState: (learningState: LearningState) => void;
  flipCard: () => void;
  isLastCard: boolean;
}

const FlashcardBack: FC<PropsWithChildren<Props>> = ({
  flashcard,
  onAnswerLearningState,
  flipCard,
  isLastCard,
}) => {
  const { deckId } = useStudySettingsStore(
    useShallow(studySettingsPropertySelector),
  );
  const { data: deckDetails } = useDeck(deckId);
  return (
    <Card className="bg-amber-100 dark:bg-slate-950 absolute backface-hidden rotate-y-180 w-full h-full">
      <CardHeader>
        <FlashcardHeader deckName={deckDetails?.name as string} />
      </CardHeader>
      <CardContent className="flex flex-col justify-center items-center gap-5 h-full text-2xl">
        <FlashcardContent card={flashcard} />
      </CardContent>
      <CardFooter>
        <TestCardControls
          onAnswerLearningState={onAnswerLearningState}
          flipCard={flipCard}
          isLastCard={isLastCard}
        />
      </CardFooter>
    </Card>
  );
};

export default FlashcardBack;
