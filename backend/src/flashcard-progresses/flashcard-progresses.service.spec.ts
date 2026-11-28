import { Test, TestingModule } from '@nestjs/testing';
import { FlashcardProgressesService } from './flashcard-progresses.service.js';

describe('FlashcardProgressesService', () => {
  let service: FlashcardProgressesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FlashcardProgressesService],
    }).compile();

    service = module.get<FlashcardProgressesService>(FlashcardProgressesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
