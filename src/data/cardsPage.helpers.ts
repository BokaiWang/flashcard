import { LearningState, type CardListItem, type FlashcardType } from "@/types";
import { isUndefined } from "lodash";

const getLearningState = (flashcard: FlashcardType): LearningState => {
  const state = flashcard.flashcardProgress?.learningState;

  return isUndefined(state) ? LearningState.NEW : state;
};

export const toCardListItem = (flashcard: FlashcardType): CardListItem => ({
  id: flashcard.id,
  word: flashcard.word,
  pronunciation: flashcard.pronunciation,
  meaning: flashcard.meaning,
  example: flashcard.example ?? "",
  cloze: flashcard.cloze,
  wordType: flashcard.wordType,
  pitchAccent: flashcard.pitchAccent,
  learningState: getLearningState(flashcard),
  source: flashcard.ownerId ? "My Card" : "System",
  updatedAt:
    flashcard.updatedAt ?? flashcard.createdAt ?? new Date(0).toISOString(),
});
