import { Module } from '@nestjs/common';
import { FlashcardProgressesService } from './flashcard-progresses.service.js';
import { FlashcardProgressesController } from './flashcard-progresses.controller.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports: [DatabaseModule],
  providers: [FlashcardProgressesService],
  controllers: [FlashcardProgressesController],
})
export class FlashcardProgressesModule {}
