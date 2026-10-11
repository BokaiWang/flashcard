import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { FlashcardProgressUpdateInput } from '../generated/prisma/models.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';

@Injectable()
export class FlashcardProgressesService {
  constructor(private readonly databaseService: DatabaseService) {}
  async findAllFlashcardProgresses(userId: string) {
    return this.databaseService.flashcardProgress.findMany({
      where: { userId },
    });
  }

  async findUniqueFlashcardProgress(params: {
    userId: string;
    cardId: string;
  }) {
    const { userId, cardId } = params;
    return this.databaseService.flashcardProgress.findUnique({
      where: {
        userId_flashcardId: {
          userId,
          flashcardId: cardId,
        },
      },
    });
  }

  async createManyFlashcardProgresses(createManyFlashcardProgressesDto: {
    progresses: CreateFlashcardProgressDto[];
  }) {
    return this.databaseService.flashcardProgress.createMany({
      data: createManyFlashcardProgressesDto.progresses,
    });
  }

  async updateFlashcardProgress(
    userId: string,
    cardId: string,
    updateFlashcardProgressDto: FlashcardProgressUpdateInput,
  ) {
    return this.databaseService.flashcardProgress.update({
      where: {
        userId_flashcardId: {
          userId,
          flashcardId: cardId,
        },
      },
      data: updateFlashcardProgressDto,
    });
  }

  async deleteFlashcardProgress(params: { userId: string; cardId: string }) {
    const { userId, cardId } = params;
    return this.databaseService.flashcardProgress.delete({
      where: {
        userId_flashcardId: {
          userId,
          flashcardId: cardId,
        },
      },
    });
  }
}
