import { Test, TestingModule } from '@nestjs/testing';
import { Mode } from '../types.js';
import { FlashcardsController } from './flashcards.controller.js';
import { FlashcardsService } from './flashcards.service.js';

describe('FlashcardsController', () => {
  let controller: FlashcardsController;
  const findStudyFlashcards = vi.fn();

  beforeEach(async () => {
    vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FlashcardsController],
      providers: [
        { provide: FlashcardsService, useValue: { findStudyFlashcards } },
      ],
    }).compile();

    controller = module.get<FlashcardsController>(FlashcardsController);
  });

  it('loads study cards with and without a signed-in user', () => {
    const query = { deckId: 'deck-1', cardCount: 1, mode: Mode.NEW };

    controller.findStudyFlashcards(null, query);
    controller.findStudyFlashcards({ id: 'user-1' }, query);

    expect(findStudyFlashcards).toHaveBeenNthCalledWith(1, {
      ...query,
      userId: undefined,
    });
    expect(findStudyFlashcards).toHaveBeenNthCalledWith(2, {
      ...query,
      userId: 'user-1',
    });
  });
});
