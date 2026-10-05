import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class DecksService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAllDecks() {
    return "I'm going to return all decks";
  }
  findOneDeck() {
    return "I'm going to return one deck";
  }

  createDeck() {
    return "I'm going to create one deck";
  }

  updateDeck() {
    return "I'm going to update one deck";
  }

  deleteDeck() {
    return "I'm going to delete one deck";
  }
}
