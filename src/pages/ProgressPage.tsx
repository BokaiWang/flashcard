import PageHeader from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
      <div className="p-10">
        <Card>
          <CardHeader className="flex justify-between">
            <div>
              <CardTitle>Learning activity</CardTitle>
              <CardDescription>Flashcards reviewed over time</CardDescription>
            </div>
            <div>7 days</div>
          </CardHeader>
          <CardContent>{/* Bar charts */}</CardContent>
        </Card>
      </div>
      <div className="p-10 flex gap-6">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Learning breakdown</CardTitle>
          </CardHeader>
          <CardContent>{/* Pie charts */}</CardContent>
        </Card>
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
