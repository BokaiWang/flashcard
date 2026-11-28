import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

interface SessionProgressProps {
  current: number;
  total: number;
  itemLabel: "Card" | "Question";
}

const SessionProgress = ({
  current,
  total,
  itemLabel,
}: SessionProgressProps) => {
  const progress = total ? Math.floor((current / total) * 100) : 0;

  return (
    <div className="flex flex-col gap-3 rounded-md border bg-neutral-50 p-3">
      <Progress className="flex justify-between" value={progress}>
        <ProgressLabel className="text-lg">
          {itemLabel} {current} of {total}
        </ProgressLabel>
        <div>
          <ProgressValue />
        </div>
      </Progress>
    </div>
  );
};

export default SessionProgress;
