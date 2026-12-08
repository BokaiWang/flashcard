import usePageTitle from "@/hooks/usePageTitle";
import PageHeader from "@/components/common/PageHeader";
import SelectDeckSection from "@/components/studyPage/SelectDeckSection";
import StudyConfigSection from "@/components/studyPage/StudyConfigSection";
import StudySessionSummary from "@/components/studyPage/StudySessionSummary";
import { Mode } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import useStudySettingsStore from "../store/studySettingsStore";
import { useLocation, useNavigate } from "react-router";
import { routes } from "@/routes.constants";
import useStudySessionStore from "@/store/studySessionStore";
import ContentContainer from "@/components/ContentContainer";
import { studyModeRequiresAccount } from "@/data/studyPage.helpers";
import useCurrentUser from "@/hooks/useCurrentUser";
import { studyConfigSchema, type FormValues } from "@/data/studyPage.constants";

const StudyPage = () => {
  usePageTitle("Study");
  const navigate = useNavigate();
  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);

  const { data: user, isPending: isCheckingAccount } = useCurrentUser();
  const hasAccount = Boolean(user);
  const updateStudySettings = useStudySettingsStore(
    (state) => state.updateStudySettings,
  );
  const resetStudySession = useStudySessionStore(
    (state) => state.resetStudySession,
  );
  const form = useForm<FormValues>({
    resolver: zodResolver(studyConfigSchema),
    defaultValues: {
      selectedDeck: searchParams.get("deck") ?? "",
      cardCount: 10,
      mode: searchParams.get("mode") === Mode.REVIEW ? Mode.REVIEW : Mode.NEW,
      dueOnly: searchParams.get("dueOnly") === "true",
      ratio: 70,
    },
  });

  const submitHandler: SubmitHandler<FormValues> = ({
    selectedDeck,
    cardCount,
    mode,
    ratio,
    dueOnly,
  }) => {
    if (!hasAccount && studyModeRequiresAccount(mode)) {
      form.setError("mode", {
        message: isCheckingAccount
          ? "Wait for the account check to finish and try again."
          : "Sign in to use this study mode.",
      });
      return;
    }

    updateStudySettings({
      deckId: selectedDeck,
      cardCount,
      mode,
      ...(mode === Mode.MIXED ? { ratio } : {}),
      ...(mode === Mode.REVIEW && dueOnly ? { dueOnly } : {}),
    });
    resetStudySession();
    navigate(routes.studySessionPage);
  };

  return (
    <>
      <PageHeader
        title="Study"
        japaneseTitle="勉強しましょう"
        description={
          <p className="text-muted-foreground">
            Choose a deck to customize your study session
          </p>
        }
      />
      <form onSubmit={form.handleSubmit(submitHandler)}>
        <ContentContainer className="grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
          <div className="min-w-0 space-y-4">
            <SelectDeckSection form={form} />
            <StudyConfigSection
              form={form}
              hasAccount={hasAccount}
              isCheckingAccount={isCheckingAccount}
            />
          </div>
          <div className="min-w-0 md:sticky md:top-20">
            <StudySessionSummary form={form} hasAccount={hasAccount} />
          </div>
        </ContentContainer>
      </form>
    </>
  );
};

export default StudyPage;
