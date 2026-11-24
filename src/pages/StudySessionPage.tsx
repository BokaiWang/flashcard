import PageHeader from "@/components/common/PageHeader";
import LearningSessionFlow from "@/components/studySessionPage/learningSession/LearningSessionFlow";
import TestSessionFlow from "@/components/studySessionPage/testSession/TestSessionFlow";
import { LogOut } from "lucide-react";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import useStudySessionCards from "@/hooks/useStudySessionCards";
import { routes } from "@/routes.constants";
import useStudySessionStore from "@/store/studySessionStore";
import useStudySettingsStore from "@/store/studySettingsStore";
import { Mode } from "@/types";
import { useNavigate } from "react-router";

const StudySessionPage = () => {
  const navigate = useNavigate();
  const studySettings = useStudySettingsStore((state) => state.studySettings);
  const resetStudySession = useStudySessionStore(
    (state) => state.resetStudySession,
  );
  const { isFetching, sessionCardCount, selectedDeckName } =
    useStudySessionCards(studySettings);
  const isTestMode = studySettings.mode === Mode.TEST;

  const leaveSession = () => {
    resetStudySession();
    navigate(routes.studyPage);
  };

  return (
    <>
      <PageHeader
        title={isTestMode ? "Test session" : "Study session"}
        japaneseTitle="勉強しています!"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{selectedDeckName}</span>
            <span aria-hidden="true">•</span>
            <span>{ModeValueTitleMap.get(studySettings.mode)}</span>
            <span aria-hidden="true">•</span>
            <span>
              {sessionCardCount} {isTestMode ? "Questions" : "cards"}
            </span>
          </div>
        }
        rightAction={{
          actionIcon: LogOut,
          actionTitle: "Exit session",
          onClick: leaveSession,
        }}
      />
      <div className="p-6">
        {isTestMode ? (
          <TestSessionFlow
            isFetching={isFetching}
            questionCount={sessionCardCount}
            onLeaveSession={leaveSession}
          />
        ) : (
          <LearningSessionFlow
            isFetching={isFetching}
            cardCount={sessionCardCount}
          />
        )}
      </div>
    </>
  );
};

export default StudySessionPage;
