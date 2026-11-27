import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { LearningState } from "@/types";
import useStudySessionStore from "@/store/studySessionStore";
import { LearningStateConfig } from "@/data/studyResultsPage.helpers";

const LearningBreakdown = () => {
  const learningStates = useStudySessionStore(
    (state) => state.studyCardLearningStates,
  );

  const counts = Object.values(learningStates).reduce(
    (acc, state) => {
      if (state !== null && state !== LearningState.NEW) {
        acc[state] += 1;
      }
      return acc;
    },
    {
      [LearningState.UNKNOWN]: 0,
      [LearningState.FAMILIAR]: 0,
      [LearningState.MASTERED]: 0,
    },
  );

  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Learning breakdown</CardTitle>
        <span className="text-sm text-muted-foreground">{total} cards</span>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Stacked progress bar */}
        <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
          {LearningStateConfig.map(({ state, color }) => {
            const percentage = total ? (counts[state] / total) * 100 : 0;

            return (
              <div
                key={state}
                className={`${color} transition-all duration-300`}
                style={{ width: `${percentage}%` }}
              />
            );
          })}
        </div>

        {/* Breakdown details */}
        <div className="grid grid-cols-3 gap-4">
          {LearningStateConfig.map(({ state, label, dotColor }) => {
            const count = counts[state];
            const percentage = total ? Math.round((count / total) * 100) : 0;

            return (
              <div key={state} className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${dotColor}`} />
                  <span className="text-sm">{label}</span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold">{count}</span>
                  <span className="text-sm text-muted-foreground">
                    ({percentage}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default LearningBreakdown;
