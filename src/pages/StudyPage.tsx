import PageHeader from "@/components/common/PageHeader";
import SelectDeckSection from "@/components/studyPage/SelectDeckSection";
import StudyConfigSection from "@/components/studyPage/StudyConfigSection";
import StudySessionSummary from "@/components/studyPage/StudySessionSummary";

const StudyPage = () => {
  return (
    <>
      <PageHeader
        title="Study"
        japaneseTitle="勉強しましょう"
        description="Choose a deck to customize your study session"
      />
      <div className="p-10 grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div className="min-w-0 space-y-4">
          <SelectDeckSection />
          <StudyConfigSection />
        </div>
        <div className="min-w-0 md:sticky md:top-20">
          <StudySessionSummary />
        </div>
      </div>
    </>
  );
};

export default StudyPage;
