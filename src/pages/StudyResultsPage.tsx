import PageHeader from "@/components/common/PageHeader";
import LearningBreakdown from "@/components/studyResultPage/LearningBreakdown";
import SessionStats from "@/components/studyResultPage/SessionStats";
import { Button } from "@/components/ui/button";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import useDecks from "@/hooks/useDecks";
import useStudySessionStore from "@/store/studySessionStore";
import useStudySettingsStore from "@/store/studySettingsStore";

const StudyResultsPage = () => {
  const studySettings = useStudySettingsStore((state) => state.studySettings);
  const studyCards = useStudySessionStore((state) => state.studyCards);
  const { data: userDecks } = useDecks();
  const selectedDeckDetails = userDecks?.find(
    ({ id }) => id === studySettings.deckId,
  );
  return (
    <>
      <PageHeader
        title="Session Complete"
        japaneseTitle="お疲れ様でした！"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{selectedDeckDetails?.name}</span>
            <span aria-hidden="true">•</span>
            <span>{ModeValueTitleMap.get(studySettings.mode)}</span>
            <span aria-hidden="true">•</span>
            <span>{studyCards.length} cards</span>
          </div>
        }
      />
      <div className="p-6">
        <SessionStats />
      </div>
      <div className="p-6">
        <LearningBreakdown />
      </div>
      <div className="px-10 md:px-40 flex justify-center gap-5">
        <Button variant={"outline"} className={"flex-1 h-12"}>
          Study again
        </Button>
        <Button className={"flex-1 h-12"}>Back to Study Settings</Button>
      </div>
    </>
  );
};

export default StudyResultsPage;
