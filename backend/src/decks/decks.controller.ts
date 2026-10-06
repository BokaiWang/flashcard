import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { DecksService } from './decks.service.js';
import {
  type DeckCreateInput,
  type DeckUpdateInput,
} from '../generated/prisma/models/Deck.js';

@Controller('decks')
export class DecksController {
  constructor(private readonly decksService: DecksService) {}

  @Get()
  findAll() {
    return this.decksService.findAllDecks();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.decksService.findOneDeck(id);
  }

  @Post()
  create(@Body() createDeckDto: DeckCreateInput) {
    return this.decksService.createDeck(createDeckDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDeckDto: DeckUpdateInput) {
    return this.decksService.updateDeck(id, updateDeckDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.decksService.deleteDeck(id);
  }
}
