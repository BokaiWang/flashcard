import { type FC, type PropsWithChildren } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import type { FlashcardType } from "@/types";
import { Button } from "../ui/button";
import FlashcardContent from "../common/FlashcardContent";
import FlashcardHeader from "../common/FlashcardHeader";

interface Props {
  deckName: string;
  flashcard: FlashcardType;
  isFirstCard: boolean;
  goNext: () => void;
  goPrevious: () => void;
}

const StudyCard: FC<PropsWithChildren<Props>> = ({
  flashcard,
  isFirstCard,
  goNext,
  goPrevious,
  deckName,
}) => {
  return (
    <Card className="bg-amber-100 dark:bg-slate-950 flex flex-col w-full h-full gap-3">
      <CardHeader>
        <FlashcardHeader deckName={deckName} />
      </CardHeader>
      <CardContent className="text-2xl flex flex-col justify-between items-center gap-1 h-full m-0!">
        <FlashcardContent card={flashcard} />
      </CardContent>
      <CardFooter className="flex justify-around">
        <Button
          disabled={isFirstCard}
          variant={"secondary"}
          onClick={goPrevious}
        >
          Previous
        </Button>
        <Button onClick={goNext}>Next</Button>
      </CardFooter>
    </Card>
  );
};

export default StudyCard;
