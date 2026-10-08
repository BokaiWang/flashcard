import { Injectable } from '@nestjs/common';
import {
  FlashcardCreateInput,
  FlashcardUpdateInput,
} from '../generated/prisma/models.js';
import { DatabaseService } from '../database/database.service.js';
@Injectable()
export class FlashcardsService {
  constructor(private readonly databaseService: DatabaseService) {}
  async findAllFlashcards(deckId: string, userId: string) {
    let flashcards: FlashcardCreateInput[] = [];

    flashcards = await this.databaseService.flashcard.findMany({
      where: {
        ownerId: userId === 'guest' ? null : userId,
        decks: {
          some: {
            deckId,
          },
        },
      },
    });

    return flashcards;
  }

  async findOneFlashcard(flashcardId: string) {
    return this.databaseService.flashcard.findUnique({
      where: { id: flashcardId },
    });
  }

  async createFlashcard(flashcard: FlashcardCreateInput) {
    return this.databaseService.flashcard.create({ data: flashcard });
  }

  async updateFlashcard(flashcardId: string, flashcard: FlashcardUpdateInput) {
    return this.databaseService.flashcard.update({
      where: { id: flashcardId },
      data: flashcard,
    });
  }

  async deleteFlashcard(flashcardId: string) {
    return this.databaseService.flashcard.delete({
      where: { id: flashcardId },
    });
  }
}
