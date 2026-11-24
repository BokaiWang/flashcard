import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';
import { UpdateFlashcardProgressDto } from './dto/update-flashcard-progress.dto.js';
import { calculateNextReview } from '../utils.js';
import { UpdateTestResultDto } from './dto/update-test-results.dto.js';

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
    deckId,
    progresses,
  }: {
    userId: string;
    deckId: string;
    progresses: CreateFlashcardProgressDto[];
  }) {
    const now = new Date();

    const progressOperations = progresses.map((progress) => {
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
          lastReviewedAt: now,
          nextReviewAt: calculateNextReview(learningState),
        },
        create: {
          userId,
          flashcardId,
          learningState,
          lastReviewedAt: now,
          nextReviewAt: calculateNextReview(learningState),
        },
      });
    });

    const activityOperation = this.databaseService.studyActivity.create({
      data: {
        userId,
        deckId,
        studiedAt: now,
        flashcardsCount: progresses.length,
      },
    });

    const results = await this.databaseService.$transaction([
      ...progressOperations,
      activityOperation,
    ]);

    return {
      progresses: results.slice(0, -1),
      activity: results.at(-1),
    };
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

  async updateTestResultsService(params: {
    userId: string;
    testResults: UpdateTestResultDto[];
  }) {
    const { userId, testResults } = params;

    const correctIds = testResults
      .filter(({ isCorrect }) => isCorrect)
      .map(({ flashcardId }) => flashcardId);
    const incorrectIds = testResults
      .filter(({ isCorrect }) => !isCorrect)
      .map(({ flashcardId }) => flashcardId);

    return this.databaseService.$transaction([
      this.databaseService.flashcardProgress.updateMany({
        where: {
          userId,
          flashcardId: { in: correctIds },
        },
        data: {
          correctCount: { increment: 1 },
        },
      }),
      this.databaseService.flashcardProgress.updateMany({
        where: {
          userId,
          flashcardId: { in: incorrectIds },
        },
        data: {
          incorrectCount: { increment: 1 },
        },
      }),
    ]);
  }
}
