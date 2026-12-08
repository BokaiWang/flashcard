import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import LearningSessionFlow from "@/components/studySessionPage/learningSession/LearningSessionFlow";
import TestSessionFlow from "@/components/studySessionPage/testSession/TestSessionFlow";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { LogOut } from "lucide-react";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import useStudySessionCards from "@/hooks/useStudySessionCards";
import { routes } from "@/routes.constants";
import useStudySessionStore from "@/store/studySessionStore";
import useStudySettingsStore from "@/store/studySettingsStore";
import { Mode } from "@/types";
import { useNavigate } from "react-router";
import ContentContainer from "@/components/ContentContainer";

const StudySessionPage = () => {
  const navigate = useNavigate();
  const studySettings = useStudySettingsStore((state) => state.studySettings);
  const resetStudySession = useStudySessionStore(
    (state) => state.resetStudySession,
  );
  const {
    isFetching,
    isLoadingSession,
    isSessionLoadError,
    retry,
    sessionCardCount,
    selectedDeckName,
  } = useStudySessionCards(studySettings);
  const isTestMode = studySettings.mode === Mode.TEST;
  const title = isTestMode ? "Test session" : "Study session";
  usePageTitle(title);
  const isDueReview =
    studySettings.mode === Mode.REVIEW && studySettings.dueOnly;
  const hasDeck = Boolean(studySettings.deckId);
  const sessionIssue = !hasDeck
    ? {
        title: "Choose a deck",
        description: "Select a deck in Study Settings to start a session.",
      }
    : isSessionLoadError
      ? {
          title: "Couldn't load study cards",
          description: "Check your connection and try again.",
        }
      : !isLoadingSession && sessionCardCount === 0
        ? {
            title: isDueReview ? "No cards due" : "No cards available",
            description: isDueReview
              ? "You're caught up on this deck. To keep studying, choose Review without the due-card filter."
              : "This deck has no cards for the selected mode. Try another mode or deck.",
          }
        : null;
  const canRetry = hasDeck && isSessionLoadError;

  const leaveSession = () => {
    resetStudySession();
    navigate(routes.studyPage);
  };

  return (
    <>
      <PageHeader
        title={title}
        japaneseTitle="勉強しています!"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{selectedDeckName}</span>
            <span aria-hidden="true">•</span>
            <span>
              {isDueReview
                ? "Review due cards"
                : ModeValueTitleMap.get(studySettings.mode)}
            </span>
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
      <ContentContainer>
        {sessionIssue ? (
          <Card className="mx-auto max-w-xl">
            <CardHeader role={canRetry ? "alert" : "status"}>
              <CardTitle>{sessionIssue.title}</CardTitle>
              <CardDescription>{sessionIssue.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex-wrap gap-3">
              {canRetry && (
                <Button type="button" onClick={() => void retry()}>
                  Try again
                </Button>
              )}
              <Button
                type="button"
                variant={canRetry ? "outline" : "default"}
                onClick={leaveSession}
              >
                Back to Study Settings
              </Button>
            </CardFooter>
          </Card>
        ) : isLoadingSession ? (
          <div className="flex justify-center py-16">
            <Spinner className="size-10" aria-label="Loading study cards" />
          </div>
        ) : isTestMode ? (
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
      </ContentContainer>
    </>
  );
};

export default StudySessionPage;
