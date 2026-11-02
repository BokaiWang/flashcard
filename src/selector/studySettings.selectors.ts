import type {
  StudySettingsActions,
  StudySettingsState,
} from "@/store/studySettingsStore";

export const studySettingsPropertySelector = ({
  studySettings,
}: StudySettingsState) => studySettings;

export const studySettingsActionSelector = ({
  updateStudySettings,
  resetStudySettings,
}: StudySettingsActions) => ({
  updateStudySettings,
  resetStudySettings,
});
