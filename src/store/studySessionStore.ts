import type { FlashcardType, LearningState } from "@/types";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type StudySessionState = {
  studyCards: FlashcardType[];
  studyCardIndex: number;
  studyCardLearningStates: Record<string, LearningState>;
};

export type StudySessionActions = {
  updateStudyCards: (cards: FlashcardType[]) => void;
  updateStudyCardIndex: (cardIndex: number) => void;
  updateStudyCardLearningState: (
    learningState: LearningState,
    cardId: string,
  ) => void;
};

const useStudySessionStore = create<StudySessionState & StudySessionActions>()(
  devtools((set) => ({
    studyCards: [],
    studyCardLearningStates: {},
    studyCardIndex: 0,
    updateStudyCards: (cards) =>
      set(() => ({ studyCards: cards }), false, "updateStudyCards"),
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
