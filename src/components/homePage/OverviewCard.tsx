import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { getLearningOverview } from "@/data/dashboard.helpers";
import { cn } from "cn";

const OverviewCard = () => {
  const learningOverview = getLearningOverview({
    studied: 0,
    mastered: 0,
    due: 0,
    streak: 0,
  });
  return (
    <Card className="w-1/3">
      <CardHeader>
        <CardTitle className="font-semibold">Learning overview</CardTitle>
        <CardDescription>
          Your overall progress across all decks
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-row flex-wrap">
        {learningOverview.map(({ key, icon: Icon, counts, description }) => (
          <div
            key={key}
            className="flex gap-3 items-center border rounded-lg p-3 flex-1"
          >
            <div
              className={cn(
                "rounded-md p-3",
                key === "streak" ? "bg-rose-50" : "bg-violet-50",
              )}
            >
              <Icon
                className={cn(
                  key === "streak" ? "text-rose-500" : "text-violet-500",
                )}
              />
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
