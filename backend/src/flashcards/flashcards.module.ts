import { Module } from '@nestjs/common';
import { FlashcardsService } from './flashcards.service.js';
import { FlashcardsController } from './flashcards.controller.js';
import { DatabaseModule } from '../database/database.module.js';
import { FlashcardsPolicy } from './flashcards-policy.js';

@Module({
  imports: [DatabaseModule],
  providers: [FlashcardsService, FlashcardsPolicy],
  controllers: [FlashcardsController],
})
export class FlashcardsModule {}
