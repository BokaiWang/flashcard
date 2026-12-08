import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import ContentContainer from "@/components/ContentContainer";
import LearningBreakdown from "@/components/studyResultPage/LearningBreakdown";
import SessionStats from "@/components/studyResultPage/SessionStats";
import { Button, buttonVariants } from "@/components/ui/button";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import useDecks from "@/hooks/useDecks";
import { routes } from "@/routes.constants";
import useStudySessionStore from "@/store/studySessionStore";
import useStudySettingsStore from "@/store/studySettingsStore";
import { Mode } from "@/types";
import { cn } from "cn";
import { Link, useNavigate } from "react-router";

const StudyResultsPage = () => {
  usePageTitle("Session Complete");
  const navigate = useNavigate();
  const studySettings = useStudySettingsStore((state) => state.studySettings);
  const isDueReview =
    studySettings.mode === Mode.REVIEW && studySettings.dueOnly;
  const studyCards = useStudySessionStore((state) => state.studyCards);
  const resetStudySession = useStudySessionStore(
    (state) => state.resetStudySession,
  );
  const { data: userDecks } = useDecks();
  const selectedDeckDetails = userDecks?.find(
    ({ id }) => id === studySettings.deckId,
  );
  const onStudyAgain = () => {
    resetStudySession();
    navigate(routes.studySessionPage);
  };

  return (
    <>
      <PageHeader
        title="Session Complete"
        japaneseTitle="お疲れ様でした！"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{selectedDeckDetails?.name}</span>
            <span aria-hidden="true">•</span>
            <span>
              {isDueReview
                ? "Review due cards"
                : ModeValueTitleMap.get(studySettings.mode)}
            </span>
            <span aria-hidden="true">•</span>
            <span>{studyCards.length} cards</span>
          </div>
        }
      />
      <ContentContainer>
        <div className="p-6">
          <SessionStats />
        </div>
        <div className="p-6">
          <LearningBreakdown />
        </div>
        <div className="px-10 md:px-40 flex justify-center gap-5">
          <Button
            onClick={onStudyAgain}
            variant={"outline"}
            className={"flex-1 h-12"}
          >
            Study again
          </Button>
          <Link
            to={routes.studyPage}
            className={cn(
              buttonVariants({ variant: "default" }),
              "flex-1 h-12",
            )}
          >
            Back to Study Settings
          </Link>
        </div>
      </ContentContainer>
    </>
  );
};

export default StudyResultsPage;
