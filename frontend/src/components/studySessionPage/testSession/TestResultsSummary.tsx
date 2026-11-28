import { Trophy } from "lucide-react";

interface TestResultsSummaryProps {
  score: number;
  total: number;
}

const TestResultsSummary = ({ score, total }: TestResultsSummaryProps) => {
  const incorrect = total - score;
  const accuracy = total ? Math.round((score / total) * 100) : 0;
  const stats = [
    { label: "Score", value: `${score} / ${total}` },
    { label: "Accuracy", value: `${accuracy}%` },
    { label: "Correct", value: score, className: "text-green-600" },
    { label: "Incorrect", value: incorrect, className: "text-red-600" },
  ];

  return (
    <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
      <div className="flex shrink-0 flex-col items-center gap-2 px-6">
        <div className="relative flex size-20 items-center justify-center">
          <span className="absolute left-0 top-5 size-2 rotate-45 rounded-full bg-pink-400" />
          <span className="absolute right-0 top-5 size-2 -rotate-45 rounded-full bg-pink-400" />
          <Trophy className="size-16 stroke-[1.75] text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Your Results</h1>
      </div>
      <div className="grid w-full grid-cols-2 rounded-xl bg-violet-50 p-4 dark:bg-violet-950 md:grid-cols-4">
        {stats.map(({ label, value, className }, index) => (
          <div
            key={label}
            className={`flex flex-col items-center gap-1 px-3 py-2 ${
              index % 2 ? "border-l" : ""
            } ${index > 1 ? "border-t md:border-t-0" : ""} ${
              index > 0 ? "md:border-l" : ""
            }`}
          >
            <span className={className}>{label}</span>
            <strong className={`text-2xl ${className ?? ""}`}>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestResultsSummary;
