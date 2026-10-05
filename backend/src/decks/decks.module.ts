import { Module } from '@nestjs/common';
import { DecksService } from './decks.service.js';
import { DecksController } from './decks.controller.js';

@Module({
  providers: [DecksService],
  controllers: [DecksController],
})
export class DecksModule {}
