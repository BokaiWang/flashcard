import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import sampleSize from 'lodash/sampleSize.js';
import { Mode } from '../types.js';
import shuffle from 'lodash/shuffle.js';
import { CreateFlashcardDto } from './dto/create-flashcard.dto.js';
import { UpdateFlashcardDto } from './dto/update-flashcard.dto.js';
@Injectable()
export class FlashcardsService {
  constructor(private readonly databaseService: DatabaseService) {}
  async findStudyFlashcards({
    deckId,
    userId,
    cardCount,
    mode,
    ratio,
    dueOnly,
  }: {
    deckId: string;
    userId?: string;
    cardCount: number;
    mode: Mode;
    ratio?: number;
    dueOnly?: boolean;
  }) {
    const accessibleOwner = [
      { ownerId: null },
      ...(userId === undefined ? [] : [{ ownerId: userId }]),
    ];
    const deck = await this.databaseService.deck.findUnique({
      where: { id: deckId, OR: accessibleOwner },
      select: { id: true },
    });
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    const deckFilter = {
      OR: accessibleOwner,
      decks: {
        some: { deckId },
      },
    };

    if (userId === undefined) {
      if (mode !== Mode.NEW) return [];

      const flashcards = await this.databaseService.flashcard.findMany({
        where: deckFilter,
      });
      return sampleSize(flashcards, cardCount);
    }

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
        const reviewFilter =
          mode === Mode.REVIEW && dueOnly
            ? {
                ...deckFilter,
                flashcardProgresses: {
                  some: { userId, nextReviewAt: { lte: new Date() } },
                },
              }
            : reviewedFilter;
        const flashcards = await this.databaseService.flashcard.findMany({
          where: reviewFilter,
        });
        return sampleSize(flashcards, cardCount);
      }
      case Mode.MIXED: {
        if (ratio === undefined) {
          return [];
        }

        const newCards = await this.databaseService.flashcard.findMany({
          where: newFilter,
        });
        if (ratio === 0) return sampleSize(newCards, cardCount);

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

  async findOneFlashcard(userId: string, flashcardId: string) {
    return this.databaseService.flashcard.findUnique({
      where: { id: flashcardId, OR: [{ ownerId: null }, { ownerId: userId }] },
    });
  }

  async createFlashcard(userId: string, flashcard: CreateFlashcardDto) {
    return this.databaseService.flashcard.create({
      data: { ownerId: userId, ...flashcard },
    });
  }

  async updateFlashcard(
    userId: string,
    flashcardId: string,
    flashcard: UpdateFlashcardDto,
  ) {
    return this.databaseService.flashcard.update({
      where: { id: flashcardId, ownerId: userId },
      data: flashcard,
    });
  }

  async deleteFlashcard(userId: string, flashcardId: string) {
    return this.databaseService.flashcard.delete({
      where: { id: flashcardId, ownerId: userId },
    });
  }

  async findAllFlashcards(userId: string) {
    const flashcards = await this.databaseService.flashcard.findMany({
      where: {
        OR: [{ ownerId: null }, ...(userId ? [{ ownerId: userId }] : [])],
      },
      include: {
        flashcardProgresses: {
          where: { userId },
          take: 1,
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    return flashcards.map(({ flashcardProgresses, ...flashcard }) => ({
      ...flashcard,
      flashcardProgress: flashcardProgresses[0],
    }));
  }

  async deleteManyFlashcards(userId: string, flashcardIds: string[]) {
    return this.databaseService.flashcard.deleteMany({
      where: {
        id: { in: flashcardIds },
        ownerId: userId,
      },
    });
  }

  async cloneFlashcards({
    userId,
    flashcardIds,
  }: {
    userId: string;
    flashcardIds: string[];
  }) {
    const sourceIds = [...new Set(flashcardIds)];
    const accessibleCards = await this.databaseService.flashcard.findMany({
      where: {
        id: { in: sourceIds },
        OR: [{ ownerId: null }, { ownerId: userId }],
      },
      select: {
        id: true,
        word: true,
        pronunciation: true,
        meaning: true,
        wordType: true,
        pitchAccent: true,
        example: true,
        cloze: true,
      },
    });

    const accessibleIds = new Set(accessibleCards.map(({ id }) => id));
    const unavailableFlashcardIds = sourceIds.filter(
      (id) => !accessibleIds.has(id),
    );
    if (accessibleCards.length === 0) {
      return { clones: [], unavailableFlashcardIds };
    }

    const clones = await this.databaseService.flashcard.createManyAndReturn({
      data: accessibleCards.map(({ id: _id, ...content }) => ({
        ...content,
        ownerId: userId,
      })),
    });

    return { clones, unavailableFlashcardIds };
  }
}
