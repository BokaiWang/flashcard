import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DecksModule } from './decks/decks.module.js';

@Module({
  imports: [DecksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
