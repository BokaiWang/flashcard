import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { getLearningOverview } from "@/data/dashboard.helpers";

interface Props {
  learningOverview?: {
    wordsStudied: number;
    mastered: number;
    dueForReview: number;
  };
}

const OverviewCard = ({ learningOverview }: Props) => {
  const overview = getLearningOverview({
    studied: learningOverview?.wordsStudied ?? 0,
    mastered: learningOverview?.mastered ?? 0,
    due: learningOverview?.dueForReview ?? 0,
  });
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">Learning overview</CardTitle>
        <CardDescription>
          Your overall progress across all decks
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-row flex-wrap">
        {overview.map(({ key, icon: Icon, counts, description }) => (
          <div
            key={key}
            className="flex gap-3 items-center border rounded-lg p-3 flex-1"
          >
            <div className={"rounded-md p-3 bg-violet-50"}>
              <Icon className={"text-violet-500"} />
            </div>
            <div className="flex flex-col justify-center items-start">
              <p className="font-semibold text-2xl">{counts}</p>
              <p className="text-muted-foreground text-nowrap">{description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default OverviewCard;
