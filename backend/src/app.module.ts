import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DecksModule } from './decks/decks.module.js';
import { DatabaseModule } from './database/database.module.js';
import { FlashcardsModule } from './flashcards/flashcards.module.js';
import { FlashcardProgressesModule } from './flashcard-progresses/flashcard-progresses.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [DecksModule, DatabaseModule, FlashcardsModule, FlashcardProgressesModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
