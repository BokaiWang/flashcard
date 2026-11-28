import { Module } from '@nestjs/common';
import { DecksService } from './decks.service.js';
import { DecksController } from './decks.controller.js';
import { DatabaseModule } from '../database/database.module.js';
import { DecksPolicy } from './decks-policy.js';

@Module({
  imports: [DatabaseModule],
  providers: [DecksService, DecksPolicy],
  controllers: [DecksController],
})
export class DecksModule {}
