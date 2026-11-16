import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { LearningState } from '../types.js';

@Injectable()
export class DashboardService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getDashboardInfo(userId: string) {
    const [learningOverview, progressByDeck, recentDecks] = await Promise.all([
      this.getLearningOverview(userId),
      this.getProgressesByDeck(userId),
      this.getRecentDecks(userId),
    ]);

    return { learningOverview, progressByDeck, recentDecks };
  }

  private async getLearningOverview(userId: string) {
    const now = new Date();

    const [wordsStudied, mastered, dueForReview] = await Promise.all([
      this.databaseService.flashcardProgress.count({
        where: { userId },
      }),
      this.databaseService.flashcardProgress.count({
        where: {
          userId,
          learningState: 'MASTERED',
        },
      }),
      this.databaseService.flashcardProgress.count({
        where: {
          userId,
          nextReviewAt: {
            lte: now,
          },
        },
      }),
    ]);

    return {
      wordsStudied,
      mastered,
      dueForReview,
    };
  }

  private async getProgressesByDeck(userId: string) {
    const [decks, progresses] = await Promise.all([
      this.databaseService.deck.findMany({
        where: {
          OR: [{ ownerId: null }, { ownerId: userId }],
        },
        select: {
          id: true,
          name: true,
          _count: {
            select: {
              flashcards: true,
            },
          },
        },
      }),

      this.databaseService.deckFlashcard.groupBy({
        by: ['deckId'],
        where: {
          deck: {
            OR: [{ ownerId: null }, { ownerId: userId }],
          },
          flashcard: {
            flashcardProgresses: {
              some: {
                userId,
                learningState: LearningState.MASTERED,
              },
            },
          },
        },
        _count: {
          _all: true,
        },
      }),
    ]);

    const masteredCountMap = new Map(
      progresses.map(({ deckId, _count }) => [deckId, _count._all]),
    );

    return decks.map(({ id, name, _count }) => ({
      deckId: id,
      deckName: name,
      totalCount: _count.flashcards,
      masteredCount: masteredCountMap.get(id) ?? 0,
    }));
  }

  private async getRecentDecks(userId: string) {
    const now = new Date();

    const activities = await this.databaseService.studyActivity.findMany({
      where: {
        userId,
        deck: {
          OR: [{ ownerId: null }, { ownerId: userId }],
        },
      },
      orderBy: {
        studiedAt: 'desc',
      },
      distinct: ['deckId'],
      take: 3,
      select: {
        studiedAt: true,
        deck: {
          select: {
            id: true,
            name: true,
            _count: {
              select: {
                flashcards: {
                  where: {
                    flashcard: {
                      flashcardProgresses: {
                        some: {
                          userId,
                          nextReviewAt: {
                            lte: now,
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    return activities.map(({ deck, studiedAt }) => ({
      deckId: deck.id,
      deckName: deck.name,
      lastStudiedAt: studiedAt,
      dueForReviewCount: deck._count.flashcards,
    }));
  }

  async getLearningActivity(userId: string, startDate: Date) {
    return this.databaseService.studyActivity.findMany({
      where: {
        userId,
        studiedAt: { gte: startDate },
      },
    });
  }
}
