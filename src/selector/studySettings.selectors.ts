import type {
  StudySettingsActions,
  StudySettingsState,
} from "@/store/studySettingsStore";

export const studySettingsPropertySelector = ({
  deckId,
  wordNumber,
  customWordNumber,
  mode,
}: StudySettingsState) => ({
  deckId,
  wordNumber,
  customWordNumber,
  mode,
});

export const studySettingsActionSelector = ({
  setDeckId,
  setWordNumber,
  setCustomWordNumber,
  setMode,
  resetStudySettings,
}: StudySettingsActions) => ({
  setDeckId,
  setWordNumber,
  setCustomWordNumber,
  setMode,
  resetStudySettings,
});
