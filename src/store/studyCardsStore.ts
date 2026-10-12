import type { FlashcardType, LearningState } from "@/types";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type StudyCardsState = {
  studyCards: FlashcardType[];
  studyCardIndex: number;
};

export type StudyCardsActions = {
  updateStudyCards: (cards: FlashcardType[]) => void;
  updateStudyCardIndex: (cardIndex: number) => void;
  updateLearningState: (learningState: LearningState) => void;
  incrementCorrectCount: () => void;
  incrementIncorrectCount: () => void;
};

const useStudyCardsStore = create<StudyCardsState & StudyCardsActions>()(
  devtools((set) => ({
    studyCards: [],
    studyCardIndex: 0,
    updateStudyCards: (cards) =>
      set(() => ({ studyCards: cards }), false, "updateStudyCards"),
    updateStudyCardIndex: (cardIndex) =>
      set(() => ({ studyCardIndex: cardIndex }), false, "updateStudyCardIndex"),
    updateLearningState: (learningState) =>
      set(
        (prevState) => {
          const cards = prevState.studyCards.map((card, index) =>
            index === prevState.studyCardIndex
              ? {
                  ...card,
                  flashcardProgress: {
                    ...card.flashcardProgress,
                    learningState,
                  },
                }
              : card,
          );

          return { studyCards: cards };
        },
        false,
        "updateLearningState",
      ),
    incrementCorrectCount: () =>
      set(
        (prevState) => {
          const cards = prevState.studyCards.map((card, index) =>
            index === prevState.studyCardIndex
              ? {
                  ...card,
                  flashcardProgress: {
                    ...card.flashcardProgress,
                    correctCount:
                      (card.flashcardProgress.correctCount ?? 0) + 1,
                  },
                }
              : card,
          );

          return { studyCards: cards };
        },
        false,
        "incrementCorrectCount",
      ),
    incrementIncorrectCount: () =>
      set(
        (prevState) => {
          const cards = prevState.studyCards.map((card, index) =>
            index === prevState.studyCardIndex
              ? {
                  ...card,
                  flashcardProgress: {
                    ...card.flashcardProgress,
                    incorrectCount:
                      (card.flashcardProgress.incorrectCount ?? 0) + 1,
                  },
                }
              : card,
          );

          return { studyCards: cards };
        },
        false,
        "incrementIncorrectCount",
      ),
  })),
);

export default useStudyCardsStore;
