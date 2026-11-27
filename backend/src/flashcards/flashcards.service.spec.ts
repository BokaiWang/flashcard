import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from '../database/database.service.js';
import { FlashcardsService } from './flashcards.service.js';

describe('FlashcardsService', () => {
  let service: FlashcardsService;
  const findMany = vi.fn();
  const createManyAndReturn = vi.fn();

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FlashcardsService,
        {
          provide: DatabaseService,
          useValue: { flashcard: { findMany, createManyAndReturn } },
        },
      ],
    }).compile();

    service = module.get<FlashcardsService>(FlashcardsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('copies accessible cards into the user library and reports unavailable IDs', async () => {
    const content = {
      word: '猫',
      pronunciation: 'ねこ',
      meaning: 'cat',
      wordType: '名詞',
      pitchAccent: 1,
      example: '',
      cloze: '',
    };
    const data = { ...content, ownerId: 'user-1' };
    const clone = { id: 'new-card', ...data };
    findMany.mockResolvedValue([{ id: 'source-card', ...content }]);
    createManyAndReturn.mockResolvedValue([clone]);

    await expect(
      service.cloneFlashcards({
        userId: 'user-1',
        flashcardIds: ['source-card', 'unavailable-card', 'source-card'],
      }),
    ).resolves.toEqual({
      clones: [clone],
      unavailableFlashcardIds: ['unavailable-card'],
    });
    expect(findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          id: { in: ['source-card', 'unavailable-card'] },
          OR: [{ ownerId: null }, { ownerId: 'user-1' }],
        },
      }),
    );
    expect(createManyAndReturn).toHaveBeenCalledWith({ data: [data] });
  });

  it('does not write when no source card is accessible', async () => {
    findMany.mockResolvedValue([]);

    await expect(
      service.cloneFlashcards({
        userId: 'user-1',
        flashcardIds: ['unavailable-card'],
      }),
    ).resolves.toEqual({
      clones: [],
      unavailableFlashcardIds: ['unavailable-card'],
    });
    expect(createManyAndReturn).not.toHaveBeenCalled();
  });
});
