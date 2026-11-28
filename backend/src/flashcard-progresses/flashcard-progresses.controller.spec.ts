import { Test, TestingModule } from '@nestjs/testing';
import { FlashcardProgressesController } from './flashcard-progresses.controller.js';

describe('FlashcardProgressesController', () => {
  let controller: FlashcardProgressesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FlashcardProgressesController],
    }).compile();

    controller = module.get<FlashcardProgressesController>(FlashcardProgressesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
