import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';
import { UpdateFlashcardProgressDto } from './dto/update-flashcard-progress.dto.js';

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
      skipDuplicates: true,
    });
  }

  async updateFlashcardProgress(updateFlashcardProgressDto: {
    progresses: UpdateFlashcardProgressDto[];
  }) {
    return this.databaseService.$transaction(
      updateFlashcardProgressDto.progresses.map((progress) => {
        const { userId, flashcardId } = progress;
        return this.databaseService.flashcardProgress.update({
          where: {
            userId_flashcardId: {
              userId: userId!,
              flashcardId: flashcardId!,
            },
          },
          data: progress,
        });
      }),
    );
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
