import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Progress, ProgressLabel, ProgressValue } from "../ui/progress";

const ProgressCard = () => {
  return (
    <Card className="w-1/3">
      <CardHeader>
        <CardTitle className="font-semibold">Progress by deck</CardTitle>
        <CardDescription>Vocabulary mastered in each deck</CardDescription>
      </CardHeader>
      <CardContent className="flex">
        <Progress className={"flex justify-between"} value={56}>
          <ProgressLabel>N5</ProgressLabel>
          <div>
            <span className="mr-10">100/500</span>
            <ProgressValue />
          </div>
        </Progress>
        <Progress className={"flex justify-between"} value={56}>
          <ProgressLabel>N5</ProgressLabel>
          <div>
            <span className="mr-10">100/500</span>
            <ProgressValue />
          </div>
        </Progress>
        <Progress className={"flex justify-between"} value={56}>
          <ProgressLabel>N5</ProgressLabel>
          <div>
            <span className="mr-10">100/500</span>
            <ProgressValue />
          </div>
        </Progress>
      </CardContent>
    </Card>
  );
};

export default ProgressCard;
