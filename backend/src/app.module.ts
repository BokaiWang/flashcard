import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DecksModule } from './decks/decks.module.js';
import { DatabaseModule } from './database/database.module.js';
import { FlashcardsModule } from './flashcards/flashcards.module.js';
import { FlashcardProgressesModule } from './flashcard-progresses/flashcard-progresses.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { DashboardModule } from './dashboard/dashboard.module.js';
import { frontendOrigins } from './config/frontend-origins.js';

@Module({
  imports: [
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d',
        idleTtl: '3d',
        trustedOrigins: frontendOrigins,
      },
    }),
    AuthorizationModule.forRoot(),
    DecksModule,
    DatabaseModule,
    FlashcardsModule,
    FlashcardProgressesModule,
    UsersModule,
    AuthModule,
    DashboardModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
