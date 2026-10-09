import PageContainer from "@/components/common/PageContainer";
import Deck from "@/components/common/Deck";
import ProgressIndicator from "@/components/common/ProgressIndicator";

const LearningPage = () => {
  return (
    <PageContainer>
      <ProgressIndicator />
      <Deck />
    </PageContainer>
  );
};

export default LearningPage;
