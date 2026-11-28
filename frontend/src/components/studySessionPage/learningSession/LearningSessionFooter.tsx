import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export interface LearningSessionFooterProps {
  variant: "learning";
  isFirstCard: boolean;
  isSessionOver: boolean;
  onPrevious: () => void;
}

const LearningSessionFooter = ({
  isFirstCard,
  isSessionOver,
  onPrevious,
}: LearningSessionFooterProps) => (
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
    {!isSessionOver && (
      <p className="text-sm text-muted-foreground">Select one to continue</p>
    )}
  </div>
);

export default LearningSessionFooter;
