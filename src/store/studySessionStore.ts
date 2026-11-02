import type { LearningState } from "@/types";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type StudySessionState = {
  studyCardIndex: number;
  studyCardLearningStates: Record<string, LearningState>;
};

export type StudySessionActions = {
  updateStudyCardIndex: (cardIndex: number) => void;
  updateStudyCardLearningState: (
    learningState: LearningState,
    cardId: string,
  ) => void;
};

const useStudySessionStore = create<StudySessionState & StudySessionActions>()(
  devtools((set) => ({
    studyCardLearningStates: {},
    studyCardIndex: 0,
    updateStudyCardIndex: (cardIndex) =>
      set(() => ({ studyCardIndex: cardIndex }), false, "updateStudyCardIndex"),
    updateStudyCardLearningState: (
      learningState: LearningState,
      cardId: string,
    ) =>
      set(
        (prevState) => {
          const updatedStates = { ...prevState.studyCardLearningStates };
          updatedStates[cardId] = learningState;

          return { studyCardLearningStates: updatedStates };
        },
        false,
        "updateStudyCardLearningState",
      ),
  })),
);

export default useStudySessionStore;
