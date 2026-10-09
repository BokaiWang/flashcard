import { Injectable } from '@nestjs/common';
import {
  FlashcardCreateInput,
  FlashcardUpdateInput,
} from '../generated/prisma/models.js';
import { DatabaseService } from '../database/database.service.js';
import sampleSize from 'lodash/sampleSize.js';
import { LearningState } from '../types.js';
@Injectable()
export class FlashcardsService {
  constructor(private readonly databaseService: DatabaseService) {}
  async findAllFlashcards({
    deckId,
    userId,
    count,
    mode,
  }: {
    deckId: string;
    userId: string;
    count: number;
    mode: 'REVIEW' | 'NEW' | 'MIXED' | 'TEST';
  }) {
    let flashcards: FlashcardCreateInput[] = [];

    const ownerId = userId === 'guest' ? null : userId;
    const getFlashcardProgressesQueryBasedOnMode = () => {
      switch (mode) {
        case 'NEW': {
          return {
            OR: [
              {
                flashcardProgresses: {
                  none: {
                    userId,
                  },
                },
              },
              {
                flashcardProgresses: {
                  some: {
                    userId,
                    learningState: LearningState.NEW,
                  },
                },
              },
            ],
          };
        }
        case 'REVIEW':
        case 'TEST': {
          return {
            flashcardProgresses: {
              some: {
                userId,
                learningState: {
                  in: [LearningState.NOT_FAMILIAR, LearningState.MASTERED],
                },
              },
            },
          };
        }
        case 'MIXED': {
          return {};
        }
      }
    };

    flashcards = await this.databaseService.flashcard.findMany({
      where: {
        ownerId,
        decks: {
          some: {
            deckId,
          },
        },
        ...getFlashcardProgressesQueryBasedOnMode(),
      },
    });
    console.log({ flashcards });
    return sampleSize(flashcards, count);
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
