import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Progress, ProgressLabel, ProgressValue } from "../ui/progress";
import { Button } from "../ui/button";

const DeckCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">Choose a deck</CardTitle>
        <CardDescription>
          Select a deck to customize your next study session
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        <div className="flex flex-col gap-3 border p-3 rounded-md">
          <Progress className={"flex justify-between"} value={56}>
            <ProgressLabel className={"text-2xl"}>N5</ProgressLabel>
            <div>
              <span className="mr-10">100/500</span>
              <ProgressValue />
            </div>
          </Progress>
          <Button className={"w-full"}>Configure study session</Button>
        </div>
        <div className="flex flex-col gap-3 border p-3 rounded-md">
          <Progress className={"flex justify-between"} value={56}>
            <ProgressLabel className={"text-2xl"}>N4</ProgressLabel>
            <div>
              <span className="mr-10">100/500</span>
              <ProgressValue />
            </div>
          </Progress>
          <Button className={"w-full"}>Configure study session</Button>
        </div>
        <div className="flex flex-col gap-3 border p-3 rounded-md">
          <Progress className={"flex justify-between"} value={56}>
            <ProgressLabel className={"text-2xl"}>N4</ProgressLabel>
            <div>
              <span className="mr-10">100/500</span>
              <ProgressValue />
            </div>
          </Progress>
          <Button className={"w-full"}>Configure study session</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DeckCard;
