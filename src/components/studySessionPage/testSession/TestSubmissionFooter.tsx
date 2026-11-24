import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export interface TestSubmissionFooterProps {
  variant: "submission";
  isSubmitting: boolean;
  onReviewQuestions: () => void;
  onSubmitAnswers: () => void;
}

const TestSubmissionFooter = ({
  onReviewQuestions,
  onSubmitAnswers,
  isSubmitting,
}: TestSubmissionFooterProps) => (
  <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
    <Button
      type="button"
      variant="outline"
      className="h-12 px-6 text-lg"
      onClick={onReviewQuestions}
    >
      <ArrowLeft />
      Review Questions
    </Button>
    <Button
      disabled={isSubmitting}
      type="button"
      className="h-12 px-6 text-lg"
      onClick={onSubmitAnswers}
    >
      <Check />
      {isSubmitting ? "Submitting…" : "Submit Answers"}
      <ArrowRight />
    </Button>
  </div>
);

export default TestSubmissionFooter;
