import type { FlashcardType } from "@/types";
import { sampleSize, shuffle } from "lodash";
import { choiceCount } from "./studyPage.constants";

export const getChoices = (card: FlashcardType, cards: FlashcardType[]) => {
  const possibleDistractors = Array.from(
    new Set([
      ...cards.filter(({ id }) => id !== card.id).map(({ word }) => word),
    ]),
  ).filter((choice) => choice && choice !== card.word);

  const distractors = sampleSize(possibleDistractors, choiceCount - 1);

  return shuffle([card.word, ...distractors]);
};
