import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import ContentContainer from "@/components/ContentContainer";
import LearningActivity from "@/components/progressPage/LearningActivity";
import LearningBreakdown from "@/components/progressPage/LearningBreakdown";
import MostDifficultWords from "@/components/progressPage/MostDifficultWords";

const ProgressPage = () => {
  usePageTitle("Progress");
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
      <ContentContainer>
        <div className="min-w-0 max-w-full mb-4">
          <LearningActivity />
        </div>
        <div className="flex min-w-0 max-w-full flex-col gap-4 md:gap-6 lg:flex-row">
          <LearningBreakdown />
          <MostDifficultWords />
        </div>
      </ContentContainer>
    </div>
  );
};

export default ProgressPage;
