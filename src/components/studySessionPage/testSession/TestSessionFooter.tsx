import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface TestSessionFooterProps {
  variant: "test";
  isFirstCard: boolean;
  isLastCard: boolean;
  hasSelectedAnswer: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

const TestSessionFooter = ({
  isFirstCard,
  isLastCard,
  hasSelectedAnswer,
  onPrevious,
  onNext,
}: TestSessionFooterProps) => (
  <div className="mt-3 flex items-center justify-between gap-4">
    <Button
      type="button"
      disabled={isFirstCard}
      variant="outline"
      className="h-12 px-5 text-lg"
      onClick={onPrevious}
    >
      <ArrowLeft />
      Previous
    </Button>
    <Button
      type="button"
      className="h-12 min-w-32 px-6 text-lg"
      disabled={!hasSelectedAnswer}
      onClick={onNext}
    >
      {isLastCard ? "Finish" : "Next"}
      <ArrowRight />
    </Button>
  </div>
);

export default TestSessionFooter;
