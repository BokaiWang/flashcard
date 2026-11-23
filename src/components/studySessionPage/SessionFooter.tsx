import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface SessionFooterProps {
  isTestMode: boolean;
  isFirstCard: boolean;
  isLastCard: boolean;
  isSessionOver: boolean;
  hasSelectedAnswer: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

const SessionFooter = ({
  isTestMode,
  isFirstCard,
  isLastCard,
  isSessionOver,
  hasSelectedAnswer,
  onPrevious,
  onNext,
}: SessionFooterProps) => {
  return (
    <div className="mt-3 flex items-center justify-between gap-4">
      <Button
        type="button"
        disabled={isFirstCard || (isTestMode && isSessionOver)}
        variant="outline"
        className="h-12 px-5 text-lg"
        onClick={onPrevious}
      >
        <ArrowLeft />
        Previous
      </Button>
      {isTestMode ? (
        <Button
          type="button"
          className="h-12 min-w-32 px-6 text-lg"
          disabled={!hasSelectedAnswer || isSessionOver}
          onClick={onNext}
        >
          {isSessionOver ? "Finished" : isLastCard ? "Finish" : "Next"}
          {!isSessionOver && <ArrowRight />}
        </Button>
      ) : (
        !isSessionOver && (
          <p className="text-sm text-muted-foreground">
            Select one to continue
          </p>
        )
      )}
    </div>
  );
};

export default SessionFooter;
