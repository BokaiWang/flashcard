import { Mode, type FlashcardType, type TestResult } from "@/types";
import { sampleSize, shuffle } from "lodash";
import { choiceCount } from "./studyPage.constants";

export const studyModeRequiresAccount = (mode: Mode) => mode !== Mode.NEW;

export const getChoices = (card: FlashcardType, cards: FlashcardType[]) => {
  const possibleDistractors = Array.from(
    new Set([
      ...cards.filter(({ id }) => id !== card.id).map(({ word }) => word),
    ]),
  ).filter((choice) => choice && choice !== card.word);

  const distractors = sampleSize(possibleDistractors, choiceCount - 1);

  return shuffle([card.word, ...distractors]);
};

export const getTestResults = (
  cards: FlashcardType[],
  answers: Record<string, string>,
  correctAnswers: Record<string, string>,
): TestResult[] =>
  cards.map((card) => {
    const userAnswer = answers[card.id] ?? "Not answered";
    const correctAnswer = correctAnswers[card.id] ?? card.word;

    return {
      id: card.id,
      question: card.cloze,
      userAnswer,
      correctAnswer,
      isCorrect: userAnswer === correctAnswer,
    };
  });
