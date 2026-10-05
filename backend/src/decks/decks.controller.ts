import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { DecksService } from './decks.service.js';

@Controller('decks')
export class DecksController {
  constructor(private readonly decksService: DecksService) {}

  @Get()
  findAll() {
    return this.decksService.findAllDecks();
  }

  @Get(':id')
  findOne() {
    return this.decksService.findOneDeck();
  }

  @Post()
  create() {
    return this.decksService.createDeck();
  }

  @Patch(':id')
  update() {
    return this.decksService.updateDeck();
  }

  @Delete(':id')
  delete() {
    return this.decksService.deleteDeck();
  }
}
