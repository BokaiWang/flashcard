import PageContainer from "@/components/common/PageContainer";
import Dashboard from "@/components/homePage/Dashboard";
import StudySettingsCard from "@/components/study/StudySettingsCard";

const HomePage = () => {
  return (
    <PageContainer>
      {/* <StudySettingsCard /> */}
      <Dashboard />
    </PageContainer>
  );
};

export default HomePage;
