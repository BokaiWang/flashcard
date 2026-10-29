import PageHeader from "@/components/common/PageHeader";
import Dashboard from "@/components/homePage/Dashboard";

const HomePage = () => {
  return (
    <>
      <PageHeader
        title="Welcome Back!"
        japaneseTitle="こんにちは"
        description={
          <p className="text-muted-foreground">
            Ready for another step in your Japanese learning journey?
          </p>
        }
      />
      <Dashboard />
    </>
  );
};

export default HomePage;
