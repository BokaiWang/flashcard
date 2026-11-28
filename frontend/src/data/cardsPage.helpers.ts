import { LearningState, type CardListItem, type FlashcardType } from "@/types";
import { isUndefined } from "lodash";
import type { BulkAction } from "@/types";
import { Copy, Trash2 } from "lucide-react";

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

export const getCardListBulkActions = (
  params: Record<string, () => void>,
): BulkAction[] => {
  const actions: Omit<BulkAction, "onClick">[] = [
    {
      key: "cloneCards",
      label: "Clone cards",
      icon: Copy,
    },
    {
      key: "deleteCards",
      label: "Delete cards",
      variant: "destructive",
      icon: Trash2,
    },
  ];

  return actions.map((action) => ({ ...action, onClick: params[action.key] }));
};
