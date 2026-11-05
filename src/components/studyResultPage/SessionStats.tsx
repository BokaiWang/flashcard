import { getStats } from "@/data/studyResultsPage.helpers";
import useStudySessionStore from "@/store/studySessionStore";
import { LearningState } from "@/types";
import { cn } from "cn";
import { Card, CardContent } from "../ui/card";

const SessionStats = () => {
  const studyCardLearningStates = useStudySessionStore(
    (state) => state.studyCardLearningStates,
  );
  const studyCards = useStudySessionStore((state) => state.studyCards);

  const counts = Object.values(studyCardLearningStates).reduce(
    (acc, curr) => {
      return {
        ...acc,
        ...(curr === LearningState.MASTERED
          ? { mastered: acc.mastered + 1 }
          : { needPractice: acc.needPractice + 1 }),
      };
    },
    {
      studied: studyCards.length,
      mastered: 0,
      needPractice: 0,
    },
  );

  const stats = getStats(counts);

  return (
    <div className="flex gap-5">
      {stats.map(
        ({ key, title, icon: Icon, iconBgColor, iconColor, count }) => (
          <Card key={key} className="flex-1">
            <CardContent className="md:py-5 flex flex-col md:flex-row items-center justify-center gap-4 rounded-md">
              <div
                className={cn(
                  "rounded-full shrink-0 size-10 md:size-14 flex items-center justify-center",
                  iconBgColor,
                )}
              >
                <Icon className={cn("size-6 md:size-7", iconColor)} />
              </div>
              <div className="text-center md:text-start text-nowrap">
                <p className="font-bold text-xl md:text-3xl">{count}</p>
                <p className="text-muted-foreground text-sm">{title}</p>
              </div>
            </CardContent>
          </Card>
        ),
      )}
    </div>
  );
};

export default SessionStats;
