import { Injectable } from '@nestjs/common';

@Injectable()
export class DecksService {
  findAllDecks() {
    return "I'm going to return all the decks";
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
