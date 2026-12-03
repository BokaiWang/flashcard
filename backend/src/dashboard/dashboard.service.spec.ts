import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { LearningState } from '../types.js';
import { DashboardService } from './dashboard.service.js';

describe('DashboardService', () => {
  let service: DashboardService;
  const findProgress = vi.fn();

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        {
          provide: DatabaseService,
          useValue: {
            flashcardProgress: {
              groupBy: vi.fn().mockResolvedValue([]),
              count: vi.fn().mockResolvedValue(0),
              findMany: findProgress,
            },
            deck: { findMany: vi.fn().mockResolvedValue([]) },
            deckFlashcard: { groupBy: vi.fn().mockResolvedValue([]) },
            studyActivity: { findMany: vi.fn().mockResolvedValue([]) },
          },
        },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('previews the three most missed visible words that have not been mastered', async () => {
    const flashcard = { word: '山', pronunciation: 'やま', meaning: 'mountain' };
    const progress = {
      flashcardId: 'card-1',
      learningState: LearningState.FAMILIAR,
      incorrectCount: 3,
    };
    findProgress.mockResolvedValue([{ ...progress, flashcard }]);

    const dashboard = await service.getDashboardInfo('user-1');

    expect(dashboard.mostDifficultWords).toEqual([{ ...progress, ...flashcard }]);
    expect(findProgress).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        where: {
          userId: 'user-1',
          incorrectCount: { gt: 0 },
          learningState: { not: LearningState.MASTERED },
          flashcard: { OR: [{ ownerId: null }, { ownerId: 'user-1' }] },
        },
        orderBy: [
          { incorrectCount: 'desc' },
          { lastReviewedAt: { sort: 'desc', nulls: 'last' } },
          { flashcardId: 'asc' },
        ],
        take: 3,
      }),
    );
  });
});
