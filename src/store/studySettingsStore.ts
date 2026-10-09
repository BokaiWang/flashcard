import type { Mode } from "@/types";
import { create } from "zustand";

export type StudySettingsState = {
  deckId: string;
  wordNumber: number | "custom";
  customWordNumber: number;
  mode: Mode | "";
};

export type StudySettingsActions = {
  setDeckId: (value: string) => void;
  setWordNumber: (value: number | "custom") => void;
  setCustomWordNumber: (value: number) => void;
  setMode: (value: Mode | "") => void;
  resetStudySettings: () => void;
};

const useStudySettings = create<StudySettingsState & StudySettingsActions>()(
  (set, _, store) => ({
    deckId: "",
    wordNumber: 0,
    customWordNumber: 0,
    mode: "",
    setDeckId: (deckId) => set(() => ({ deckId })),
    setWordNumber: (wordNumber) => set(() => ({ wordNumber })),
    setCustomWordNumber: (customWordNumber) =>
      set(() => ({ customWordNumber })),
    setMode: (mode) => set(() => ({ mode })),
    resetStudySettings: () => set(store.getInitialState()),
  }),
);

// const useStudySettings = createSelectors(useStudySettingsBase);

export default useStudySettings;
