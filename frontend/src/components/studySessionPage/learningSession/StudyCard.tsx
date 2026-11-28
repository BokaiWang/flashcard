import { Card, CardContent } from "../../ui/card";
import { Spinner } from "../../ui/spinner";
import PitchAccent from "../../common/PitchAccent";
import { Separator } from "../../ui/separator";

interface Props {
  isFetching: boolean;
  shouldReveal: boolean;
  word: string;
  pronunciation: string;
  pitchAccent: number;
  wordType: string;
  meaning: string;
  example: string;
}

const StudyCard = ({
  isFetching,
  shouldReveal,
  word,
  pronunciation,
  pitchAccent,
  wordType,
  meaning,
  example,
}: Props) => {
  return (
    <Card className="bg-neutral-50 mt-5 h-100 pb-0">
      {isFetching ? (
        <CardContent className="h-full justify-center items-center">
          <Spinner className="size-10" />
        </CardContent>
      ) : (
        <CardContent className="text-2xl flex flex-col justify-between items-center gap-1 flex-1">
          <div className="border-b pb-6 flex flex-col gap-3 justify-center items-center w-full">
            <div className="flex gap-3 justify-center items-center">
              <p>{word}</p>
            </div>
            <div className="flex gap-3 justify-center items-center">
              <p className="text-2xl">{pronunciation}</p>
              <PitchAccent pitchAccent={pitchAccent} />
            </div>
            <p className="text-2xl">{wordType}</p>
          </div>
          <div className="flex w-full flex-1 flex-col">
            {shouldReveal ? (
              <>
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-center">{meaning}</p>
                </div>
                <Separator />
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-center text-xl">{example}</p>
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center">
                <p className="text-center text-base text-muted-foreground">
                  Try to recall the meaning before revealing the answer.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default StudyCard;
