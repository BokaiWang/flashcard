import { Mode } from "@/types";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type StudySettings = {
  deckId: string;
  cardCount: number;
  mode: Mode;
  ratio?: number;
  dueOnly?: boolean;
};

export type StudySettingsState = {
  studySettings: StudySettings;
};

export type StudySettingsActions = {
  updateStudySettings: (config: StudySettings) => void;
  resetStudySettings: () => void;
};

const useStudySettingsStore = create<
  StudySettingsState & StudySettingsActions
>()(
  devtools((set, _, store) => ({
    studySettings: {
      deckId: "",
      cardCount: 0,
      mode: Mode.NEW,
    },
    updateStudySettings: (studySettings) =>
      set({ studySettings }, undefined, "updateStudySettings"),
    resetStudySettings: () =>
      set(store.getInitialState(), undefined, "resetStudySettings"),
  })),
);

export default useStudySettingsStore;
