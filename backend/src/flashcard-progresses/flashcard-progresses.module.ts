import { Module } from '@nestjs/common';
import { FlashcardProgressesService } from './flashcard-progresses.service.js';
import { FlashcardProgressesController } from './flashcard-progresses.controller.js';
import { DatabaseModule } from '../database/database.module.js';
import { FlashcardProgressesPolicy } from './flashcard-progresses-policy.js';

@Module({
  imports: [DatabaseModule],
  providers: [FlashcardProgressesService, FlashcardProgressesPolicy],
  controllers: [FlashcardProgressesController],
})
export class FlashcardProgressesModule {}
