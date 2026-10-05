import { Module } from '@nestjs/common';
import { DecksService } from './decks.service.js';
import { DecksController } from './decks.controller.js';
import { DatabaseModule } from '../database/database.module.js';

@Module({
  imports: [DatabaseModule],
  providers: [DecksService],
  controllers: [DecksController],
})
export class DecksModule {}
