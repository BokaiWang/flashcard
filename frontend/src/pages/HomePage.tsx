import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import ContentContainer from "@/components/ContentContainer";
import Dashboard from "@/components/homePage/Dashboard";

const HomePage = () => {
  usePageTitle("Home");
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
      <ContentContainer className="flex flex-col-reverse gap-3 md:flex-row">
        <Dashboard />
      </ContentContainer>
    </>
  );
};

export default HomePage;
