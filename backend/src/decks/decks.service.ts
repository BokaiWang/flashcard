import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import {
  type DeckCreateInput,
  type DeckUpdateInput,
} from '../generated/prisma/models/Deck.js';

@Injectable()
export class DecksService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAllDecks() {
    return this.databaseService.deck.findMany();
  }
  async findOneDeck(id: string) {
    return this.databaseService.deck.findUnique({ where: { id } });
  }

  async createDeck(createDeckDto: DeckCreateInput) {
    return this.databaseService.deck.create({ data: createDeckDto });
  }

  async updateDeck(id: string, updateDeckDto: DeckUpdateInput) {
    return this.databaseService.deck.update({
      where: { id },
      data: updateDeckDto,
    });
  }

  async deleteDeck(id: string) {
    return this.databaseService.deck.delete({ where: { id } });
  }
}
