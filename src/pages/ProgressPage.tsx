import PageHeader from "@/components/common/PageHeader";
import LearningActivity from "@/components/progressPage/LearningActivity";
import LearningBreakdown from "@/components/progressPage/LearningBreakdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ProgressPage = () => {
  return (
    <>
      <PageHeader
        title="Progress"
        description={
          <p className="text-muted-foreground">
            Track your learning, analyze your performance, and identify words to
            improve
          </p>
        }
      />
      <div className="p-4 sm:p-6 lg:p-10">
        <LearningActivity />
      </div>
      <div className="flex flex-col gap-4 px-4 pb-24 sm:gap-6 sm:px-6 lg:flex-row lg:px-10 lg:pb-10">
        <LearningBreakdown />
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Most difficult words</CardTitle>
          </CardHeader>
          <CardContent>{/* Pie charts */}</CardContent>
        </Card>
      </div>
    </>
  );
};

export default ProgressPage;
