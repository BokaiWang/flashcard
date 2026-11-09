import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';
import { UpdateFlashcardProgressDto } from './dto/update-flashcard-progress.dto.js';

@Injectable()
export class FlashcardProgressesService {
  constructor(private readonly databaseService: DatabaseService) {}
  async findAllFlashcardProgresses(userId: string) {
    return this.databaseService.flashcardProgress.findMany({
      where: { userId },
    });
  }

  async findUniqueFlashcardProgress(params: {
    userId: string;
    cardId: string;
  }) {
    const { userId, cardId } = params;
    return this.databaseService.flashcardProgress.findUnique({
      where: {
        userId_flashcardId: {
          userId,
          flashcardId: cardId,
        },
      },
    });
  }

  async saveManyFlashcardProgresses({
    userId,
    progresses,
  }: {
    userId: string;
    progresses: CreateFlashcardProgressDto[];
  }) {
    return this.databaseService.$transaction(
      progresses.map((progress) => {
        const { flashcardId, learningState } = progress;
        return this.databaseService.flashcardProgress.upsert({
          where: {
            userId_flashcardId: {
              userId,
              flashcardId: flashcardId,
            },
          },
          update: {
            learningState,
            lastReviewedAt: new Date(),
          },
          create: {
            userId,
            flashcardId,
            learningState,
            lastReviewedAt: new Date(),
          },
        });
      }),
    );
  }

  async updateFlashcardProgress({
    userId,
    progresses,
  }: {
    userId: string;
    progresses: UpdateFlashcardProgressDto[];
  }) {
    return this.databaseService.$transaction(
      progresses.map((progress) => {
        const { flashcardId } = progress;
        return this.databaseService.flashcardProgress.update({
          where: {
            userId_flashcardId: {
              userId,
              flashcardId: flashcardId!,
            },
          },
          data: progress,
        });
      }),
    );
  }

  async deleteFlashcardProgress(params: { userId: string; cardId: string }) {
    const { userId, cardId } = params;
    return this.databaseService.flashcardProgress.delete({
      where: {
        userId_flashcardId: {
          userId,
          flashcardId: cardId,
        },
      },
    });
  }
}
