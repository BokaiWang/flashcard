import { Injectable } from '@nestjs/common';
import {
  FlashcardCreateInput,
  FlashcardUpdateInput,
} from '../generated/prisma/models.js';
import { DatabaseService } from '../database/database.service.js';
import sampleSize from 'lodash/sampleSize.js';
import { Mode } from '../types.js';
import shuffle from 'lodash/shuffle.js';
@Injectable()
export class FlashcardsService {
  constructor(private readonly databaseService: DatabaseService) {}
  async findAllFlashcards({
    deckId,
    userId,
    cardCount,
    mode,
    ratio,
  }: {
    deckId: string;
    userId: string;
    cardCount: number;
    mode: Mode;
    ratio?: number;
  }) {
    const deckFilter = {
      decks: {
        some: { deckId },
      },
    };

    const newFilter = {
      ...deckFilter,
      flashcardProgresses: {
        none: { userId },
      },
    };

    const reviewedFilter = {
      ...deckFilter,
      flashcardProgresses: {
        some: { userId },
      },
    };

    switch (mode) {
      case Mode.NEW: {
        const flashcards = await this.databaseService.flashcard.findMany({
          where: newFilter,
        });
        return sampleSize(flashcards, cardCount);
      }
      case Mode.REVIEW:
      case Mode.TEST: {
        const flashcards = await this.databaseService.flashcard.findMany({
          where: reviewedFilter,
        });
        return sampleSize(flashcards, cardCount);
      }
      case Mode.MIXED: {
        if (!ratio) {
          return [];
        }

        const newCards = await this.databaseService.flashcard.findMany({
          where: newFilter,
        });

        const reviewedCards = await this.databaseService.flashcard.findMany({
          where: reviewedFilter,
        });

        const reviewedCardCount = Math.floor((cardCount * ratio) / 100);
        const newCardCount = cardCount - reviewedCardCount;
        const selectedReviewedCards = sampleSize(
          reviewedCards,
          reviewedCardCount,
        );
        const selectedNewCards = sampleSize(newCards, newCardCount);
        const remainingCount =
          cardCount - selectedReviewedCards.length - selectedNewCards.length;

        if (remainingCount > 0) {
          const selectedIds = new Set(
            [...selectedNewCards, ...selectedReviewedCards].map(
              (card) => card.id,
            ),
          );

          const remainingCards = [...newCards, ...reviewedCards].filter(
            (card) => !selectedIds.has(card.id),
          );

          const extraCards = sampleSize(remainingCards, remainingCount);

          return shuffle([
            ...selectedNewCards,
            ...selectedReviewedCards,
            ...extraCards,
          ]);
        } else {
          return shuffle([...selectedNewCards, ...selectedReviewedCards]);
        }
      }
      default: {
        return [];
      }
    }
  }

  async findOneFlashcard(flashcardId: string) {
    return this.databaseService.flashcard.findUnique({
      where: { id: flashcardId },
    });
  }

  async createFlashcard(flashcard: FlashcardCreateInput) {
    return this.databaseService.flashcard.create({ data: flashcard });
  }

  async updateFlashcard(flashcardId: string, flashcard: FlashcardUpdateInput) {
    return this.databaseService.flashcard.update({
      where: { id: flashcardId },
      data: flashcard,
    });
  }

  async deleteFlashcard(flashcardId: string) {
    return this.databaseService.flashcard.delete({
      where: { id: flashcardId },
    });
  }
}
