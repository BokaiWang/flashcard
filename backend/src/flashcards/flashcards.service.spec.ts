import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { LearningState, Mode } from '../types.js';
import { FlashcardsService } from './flashcards.service.js';

describe('FlashcardsService', () => {
  let service: FlashcardsService;
  const findMany = vi.fn();
  const findDeck = vi.fn();
  const createManyAndReturn = vi.fn();

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FlashcardsService,
        {
          provide: DatabaseService,
          useValue: {
            deck: { findUnique: findDeck },
            flashcard: { findMany, createManyAndReturn },
          },
        },
      ],
    }).compile();

    service = module.get<FlashcardsService>(FlashcardsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it.each([undefined, 'user-1'])(
    'rejects unavailable decks before fetching study cards (user: %s)',
    async (userId) => {
      findDeck.mockResolvedValue(null);

      await expect(
        service.findStudyFlashcards({
          deckId: 'deck-1',
          userId,
          cardCount: 1,
          mode: Mode.NEW,
        }),
      ).rejects.toThrow(NotFoundException);
      expect(findMany).not.toHaveBeenCalled();
    },
  );

  it(
    'lets guests start New sessions with system cards and no saved progress',
    async () => {
      findDeck.mockResolvedValue({ id: 'system-deck' });
      findMany.mockResolvedValue([{ id: 'system-card' }]);

      await expect(
        service.findStudyFlashcards({
          deckId: 'system-deck',
          cardCount: 1,
          mode: Mode.NEW,
        }),
      ).resolves.toEqual([{ id: 'system-card' }]);
      expect(findDeck).toHaveBeenCalledWith({
        where: { id: 'system-deck', OR: [{ ownerId: null }] },
        select: { id: true },
      });
      expect(findMany).toHaveBeenCalledExactlyOnceWith({
        where: {
          OR: [{ ownerId: null }],
          decks: { some: { deckId: 'system-deck' } },
        },
      });
    },
  );

  it.each([Mode.REVIEW, Mode.MIXED, Mode.TEST])(
    'does not query saved progress for guest %s sessions',
    async (mode) => {
      findDeck.mockResolvedValue({ id: 'system-deck' });

      await expect(
        service.findStudyFlashcards({
          deckId: 'system-deck',
          cardCount: 1,
          mode,
        }),
      ).resolves.toEqual([]);
      expect(findMany).not.toHaveBeenCalled();
    },
  );

  it('selects due cards for the current user and deck up to the requested count', async () => {
    findDeck.mockResolvedValue({ id: 'deck-1' });
    findMany.mockResolvedValue([{ id: 'card-1' }, { id: 'card-2' }]);
    const before = Date.now();

    const cards = await service.findStudyFlashcards({
      deckId: 'deck-1',
      userId: 'user-1',
      cardCount: 1,
      mode: Mode.REVIEW,
      dueOnly: true,
    });

    expect(cards).toHaveLength(1);
    expect(findMany).toHaveBeenCalledExactlyOnceWith({
      where: {
        OR: [{ ownerId: null }, { ownerId: 'user-1' }],
        decks: { some: { deckId: 'deck-1' } },
        flashcardProgresses: {
          some: { userId: 'user-1', nextReviewAt: { lte: expect.any(Date) } },
        },
      },
    });
    const cutoff =
      findMany.mock.calls[0][0].where.flashcardProgresses.some.nextReviewAt.lte;
    expect(cutoff.getTime()).toBeGreaterThanOrEqual(before);
    expect(cutoff.getTime()).toBeLessThanOrEqual(Date.now());
  });

  it.each([undefined, false])(
    'keeps all previously studied cards eligible for Review with dueOnly=%s',
    async (dueOnly) => {
      findDeck.mockResolvedValue({ id: 'deck-1' });
      findMany.mockResolvedValue([{ id: 'card-1' }]);

      await service.findStudyFlashcards({
        deckId: 'deck-1',
        userId: 'user-1',
        cardCount: 1,
        mode: Mode.REVIEW,
        dueOnly,
      });

      expect(findMany).toHaveBeenCalledExactlyOnceWith({
        where: {
          OR: [{ ownerId: null }, { ownerId: 'user-1' }],
          decks: { some: { deckId: 'deck-1' } },
          flashcardProgresses: { some: { userId: 'user-1' } },
        },
      });
    },
  );

  it('checks deck and card visibility when loading a study session', async () => {
    findDeck.mockResolvedValue({ id: 'deck-1' });
    findMany.mockResolvedValue([{ id: 'card-1' }]);

    await expect(
      service.findStudyFlashcards({
        deckId: 'deck-1',
        userId: 'user-1',
        cardCount: 1,
        mode: Mode.NEW,
      }),
    ).resolves.toEqual([{ id: 'card-1' }]);
    const accessibleOwner = [{ ownerId: null }, { ownerId: 'user-1' }];
    expect(findDeck).toHaveBeenCalledWith({
      where: { id: 'deck-1', OR: accessibleOwner },
      select: { id: true },
    });
    expect(findMany).toHaveBeenCalledWith({
      where: {
        OR: accessibleOwner,
        decks: { some: { deckId: 'deck-1' } },
        flashcardProgresses: { none: { userId: 'user-1' } },
      },
    });
  });

  it('uses only new cards when mixed practice requests zero percent reviewed', async () => {
    findDeck.mockResolvedValue({ id: 'deck-1' });
    findMany.mockResolvedValue([{ id: 'new-card' }]);

    await expect(
      service.findStudyFlashcards({
        deckId: 'deck-1',
        userId: 'user-1',
        cardCount: 2,
        mode: Mode.MIXED,
        ratio: 0,
      }),
    ).resolves.toEqual([{ id: 'new-card' }]);
    expect(findMany).toHaveBeenCalledExactlyOnceWith({
      where: {
        OR: [{ ownerId: null }, { ownerId: 'user-1' }],
        decks: { some: { deckId: 'deck-1' } },
        flashcardProgresses: { none: { userId: 'user-1' } },
      },
    });
  });

  it('returns the signed-in user’s progress as a single optional object per card', async () => {
    const progress = {
      userId: 'user-1',
      flashcardId: 'studied-card',
      learningState: LearningState.MASTERED,
    };
    findMany.mockResolvedValue([
      { id: 'studied-card', flashcardProgresses: [progress] },
      { id: 'new-card', flashcardProgresses: [] },
    ]);

    await expect(service.findAllFlashcards('user-1')).resolves.toStrictEqual([
      { id: 'studied-card', flashcardProgress: progress },
      { id: 'new-card', flashcardProgress: undefined },
    ]);
    expect(findMany).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        include: {
          flashcardProgresses: { where: { userId: 'user-1' }, take: 1 },
        },
      }),
    );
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
