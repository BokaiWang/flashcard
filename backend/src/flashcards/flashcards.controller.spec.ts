import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Mode } from '../types.js';
import { FindFlashcardsDto } from './dto/find-flashcards.dto.js';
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

  it.each([
    ['true', true],
    ['false', false],
  ])('passes dueOnly=%s to the service as a boolean', async (value, dueOnly) => {
    const query = await new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }).transform(
      { deckId: 'deck-1', cardCount: '1', mode: Mode.REVIEW, dueOnly: value },
      { type: 'query', metatype: FindFlashcardsDto },
    );

    controller.findStudyFlashcards({ id: 'user-1' }, query);

    expect(findStudyFlashcards).toHaveBeenCalledExactlyOnceWith({
      deckId: 'deck-1',
      cardCount: 1,
      mode: Mode.REVIEW,
      userId: 'user-1',
      dueOnly,
    });
  });

  it('rejects invalid dueOnly query flags', async () => {
    await expect(
      new ValidationPipe({ transform: true }).transform(
        { deckId: 'deck-1', cardCount: '1', mode: Mode.REVIEW, dueOnly: 'yes' },
        { type: 'query', metatype: FindFlashcardsDto },
      ),
    ).rejects.toThrow(BadRequestException);
  });
});
