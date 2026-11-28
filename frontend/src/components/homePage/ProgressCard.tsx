import { isEmpty } from "@/helpers";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Progress, ProgressLabel, ProgressValue } from "../ui/progress";
import { ScrollArea } from "../ui/scroll-area";

interface Props {
  progressByDeck?: {
    deckId: string;
    deckName: string;
    totalCount: number;
    masteredCount: number;
  }[];
}

const ProgressCard = ({ progressByDeck }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">Progress by deck</CardTitle>
        <CardDescription>Vocabulary mastered in each deck</CardDescription>
      </CardHeader>
      <ScrollArea className={"max-h-48"}>
        <CardContent className="flex">
          {progressByDeck?.map(
            ({ deckId, deckName, totalCount, masteredCount }) => {
              const percentage = !isEmpty(totalCount)
                ? Math.round((masteredCount / totalCount) * 100)
                : 0;
              return (
                <Progress
                  key={deckId}
                  className={"flex justify-between"}
                  value={percentage}
                >
                  <ProgressLabel>{deckName}</ProgressLabel>
                  <div>
                    <span className="mr-10">
                      {masteredCount}/{totalCount}
                    </span>
                    <ProgressValue />
                  </div>
                </Progress>
              );
            },
          )}
        </CardContent>
      </ScrollArea>
    </Card>
  );
};

export default ProgressCard;
