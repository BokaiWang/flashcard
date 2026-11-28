import TestResultsBreakdown from "@/components/studySessionPage/testSession/TestResultsBreakdown";
import TestResultsSummary from "@/components/studySessionPage/testSession/TestResultsSummary";
import { Button } from "@/components/ui/button";
import useStudySessionStore from "@/store/studySessionStore";
import { ArrowLeft } from "lucide-react";

interface TestResultsProps {
  onBackToStudy: () => void;
}

const TestResultsScreen = ({ onBackToStudy }: TestResultsProps) => {
  const results = useStudySessionStore((state) => state.testResults);
  const score = results.filter(({ isCorrect }) => isCorrect).length;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-2xl border bg-card p-4 shadow-sm md:p-6">
      <TestResultsSummary score={score} total={results.length} />
      <TestResultsBreakdown results={results} />
      <Button
        type="button"
        className="mx-auto h-14 w-full max-w-xl text-lg"
        onClick={onBackToStudy}
      >
        <ArrowLeft />
        Back to Study
      </Button>
    </div>
  );
};

export default TestResultsScreen;
