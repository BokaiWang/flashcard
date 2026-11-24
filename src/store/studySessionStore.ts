import type { FlashcardType, LearningState, TestResult } from "@/types";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getChoices } from "@/data/studyPage.helpers";

export type TestPhase = "questions" | "submission" | "results";

export type StudySessionState = {
  studyCards: FlashcardType[];
  studyCardIndex: number;
  studyCardLearningStates: Record<string, LearningState>;
  testAnswers: Record<string, string>;
  testCorrectAnswers: Record<string, string>;
  testChoices: Record<string, string[]>;
  testResults: TestResult[];
  testPhase: TestPhase;
  isSessionOver: boolean;
};

export type StudySessionActions = {
  updateStudyCards: (cards: FlashcardType[]) => void;
  initializeTestSession: (cards: FlashcardType[]) => void;
  updateStudyCardIndex: (cardIndex: number) => void;
  updateStudyCardLearningState: (
    learningState: LearningState,
    cardId: string,
  ) => void;
  updateTestAnswer: (cardId: string, answer: string) => void;
  updateTestResults: (results: TestResult[]) => void;
  updateTestPhase: (phase: TestPhase) => void;
  updateIsSessionOver: (isOver: boolean) => void;
  resetStudySession: () => void;
};

const useStudySessionStore = create<StudySessionState & StudySessionActions>()(
  devtools((set) => ({
    studyCards: [],
    studyCardLearningStates: {},
    testAnswers: {},
    testCorrectAnswers: {},
    testChoices: {},
    testResults: [],
    testPhase: "questions",
    studyCardIndex: 0,
    isSessionOver: false,
    updateStudyCards: (cards) =>
      set(() => ({ studyCards: cards }), false, "updateStudyCards"),
    initializeTestSession: (cards) =>
      set(
        () => ({
          studyCards: cards,
          testCorrectAnswers: Object.fromEntries(
            cards.map(({ id, word }) => [id, word]),
          ),
          testChoices: Object.fromEntries(
            cards.map((card) => [card.id, getChoices(card, cards)]),
          ),
          testResults: [],
          testPhase: "questions",
        }),
        false,
        "initializeTestSession",
      ),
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
    updateTestAnswer: (cardId, answer) =>
      set(
        (prevState) => ({
          testAnswers: { ...prevState.testAnswers, [cardId]: answer },
        }),
        false,
        "updateTestAnswer",
      ),
    updateTestResults: (testResults) =>
      set(() => ({ testResults }), false, "updateTestResults"),
    updateTestPhase: (testPhase) =>
      set(() => ({ testPhase }), false, "updateTestPhase"),
    updateIsSessionOver: (isOver) =>
      set(
        () => {
          return { isSessionOver: isOver };
        },
        false,
        "updateIsSessionOver",
      ),
    resetStudySession: () =>
      set(
        () => {
          return {
            studyCards: [],
            studyCardLearningStates: {},
            testAnswers: {},
            testCorrectAnswers: {},
            testChoices: {},
            testResults: [],
            testPhase: "questions",
            studyCardIndex: 0,
            isSessionOver: false,
          };
        },
        false,
        "resetStudySession",
      ),
  })),
);

export default useStudySessionStore;
