import { type FC, type PropsWithChildren } from "react";
import type { FlashcardType } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useStudySettingsStore from "@/store/studySettingsStore";
import { useShallow } from "zustand/react/shallow";
import { studySettingsPropertySelector } from "@/selector/studySettings.selectors";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import useTestSession from "@/store/testSessionStore";
import { testSessionActionSelector } from "@/selector/testSession.selectors";
import { useDeck } from "@/hooks/useDeck";
import useStudySessionStore from "@/store/studySessionStore";
interface Props {
  cardIndex: number;
  flashcard: FlashcardType;
  flipCard: () => void;
}

const FlashcardFront: FC<PropsWithChildren<Props>> = ({
  cardIndex,
  flashcard,
  flipCard,
}) => {
  const { deckId } = useStudySettingsStore(
    useShallow(studySettingsPropertySelector),
  );
  const { data: deckDetails } = useDeck(deckId);
  const incrementCorrectCount = useStudySessionStore(
    (state) => state.incrementCorrectCount,
  );
  const incrementIncorrectCount = useStudySessionStore(
    (state) => state.incrementIncorrectCount,
  );
  const studyCards = useStudySessionStore((state) => state.studyCards);

  const { updateChoices } = useTestSession(
    useShallow(testSessionActionSelector),
  );

  const onAnswer = (choice: string) => {
    flipCard();
    updateChoices(choice);

    const currentCard = studyCards[cardIndex];

    if (choice === currentCard.word) {
      incrementCorrectCount();
    } else {
      incrementIncorrectCount();
    }
  };

  return (
    <Card className="bg-amber-100 dark:bg-slate-950 absolute backface-hidden w-full h-full">
      <CardHeader>
        <CardTitle className="text-2xl m-auto">{deckDetails?.name}</CardTitle>
      </CardHeader>
      <CardContent className="text-4xl flex flex-col justify-center items-center gap-8 h-full mb-20">
        <div className="flex flex-col gap-3 w-full items-start">
          <p>
            {cardIndex + 1} - {flashcard.cloze}
          </p>
          <Separator />
          <div className="flex flex-col gap-3 ">
            {flashcard.choices?.map((choice, index) => (
              <Button
                key={choice}
                onClick={() => onAnswer(choice)}
                className="w-40 h-10 text-xl justify-start!"
              >
                {index + 1} - {choice}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FlashcardFront;
