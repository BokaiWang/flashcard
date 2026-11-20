import PageHeader from "@/components/common/PageHeader";
import LearningActivity from "@/components/progressPage/LearningActivity";
import LearningBreakdown from "@/components/progressPage/LearningBreakdown";
import MostDifficultWords from "@/components/progressPage/MostDifficultWords";

const ProgressPage = () => {
  return (
    <div className="min-w-0 max-w-full overflow-x-clip">
      <PageHeader
        title="Progress"
        description={
          <p className="text-muted-foreground">
            Track your learning, analyze your performance, and identify words to
            improve
          </p>
        }
      />
      <div className="min-w-0 max-w-full p-4 md:p-6 lg:p-10">
        <LearningActivity />
      </div>
      <div className="flex min-w-0 max-w-full flex-col gap-4 px-4 pb-4 md:gap-6 md:px-6 md:pb-6 lg:flex-row lg:px-10 lg:pb-10">
        <LearningBreakdown />
        <MostDifficultWords />
      </div>
    </div>
  );
};

export default ProgressPage;
