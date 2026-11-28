import { ClipboardCheck } from "lucide-react";

interface TestSubmissionProps {
  questionCount: number;
}

const TestSubmissionScreen = ({ questionCount }: TestSubmissionProps) => {
  return (
    <div className="mx-auto mt-5 flex min-h-112 w-full max-w-3xl items-center justify-center rounded-2xl border bg-card p-6 text-center shadow-sm">
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex size-32 items-center justify-center">
          <span className="absolute left-1 top-7 size-3 rotate-45 rounded-full bg-pink-400" />
          <span className="absolute left-4 top-17 size-2 rotate-45 rounded-full bg-violet-300" />
          <span className="absolute right-1 top-7 size-3 -rotate-45 rounded-full bg-pink-400" />
          <span className="absolute right-4 top-17 size-2 -rotate-45 rounded-full bg-violet-300" />
          <div className="flex size-24 items-center justify-center rounded-3xl bg-violet-50 dark:bg-violet-950">
            <ClipboardCheck className="size-20 stroke-[1.75] text-primary" />
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            You&apos;ve finished all {questionCount} questions!
          </h2>
          <p className="text-lg font-semibold text-muted-foreground md:text-xl">
            Ready to submit your answers?
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestSubmissionScreen;
