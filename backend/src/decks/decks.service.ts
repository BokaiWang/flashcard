import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { CreateDeckDto } from './dto/create-deck.dto.js';
import { UpdateDeckDto } from './dto/update-deck.dto.js';
import { CreateFlashcardDto } from '../flashcards/dto/create-flashcard.dto.js';

@Injectable()
export class DecksService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAllDecks(userId?: string) {
    // Get system-owned and user's decks
    const decks = await this.databaseService.deck.findMany({
      where: {
        OR: [{ ownerId: null }, ...(userId ? [{ ownerId: userId }] : [])],
      },
      select: {
        id: true,
        name: true,
        ownerId: true,
        updatedAt: true,
        _count: {
          select: {
            flashcards: true,
          },
        },
      },
    });

    if (!userId) {
      return decks.map((deck) => ({
        id: deck.id,
        name: deck.name,
        ownerId: deck.ownerId,
        updatedAt: deck.updatedAt,
        flashcardCount: deck._count.flashcards,
        masteredCount: 0,
      }));
    }

    const masteredCounts = await this.databaseService.deckFlashcard.groupBy({
      by: ['deckId'],
      where: {
        deckId: {
          in: decks.map((deck) => deck.id),
        },
        flashcard: {
          flashcardProgresses: {
            some: {
              userId,
              learningState: 'MASTERED',
            },
          },
        },
      },
      _count: {
        _all: true,
      },
    });

    const masteredCountsMap = new Map(
      masteredCounts.map((item) => [item.deckId, item._count._all]),
    );

    return decks.map(({ _count, ...deck }) => ({
      ...deck,
      flashcardCount: _count.flashcards,
      masteredCount: masteredCountsMap.get(deck.id) ?? 0,
    }));
  }

  async findOneDeck(deckId: string, userId?: string) {
    const deck = await this.databaseService.deck.findUnique({
      where: { id: deckId },
      include: {
        flashcards: {
          include: {
            flashcard: {
              include: {
                flashcardProgresses: {
                  where: { userId: userId ?? '__no_user__' },
                },
              },
            },
          },
        },
      },
    });
    if (!deck) {
      throw new NotFoundException(`Deck with ${deckId} cannot be found`);
    }

    return {
      ...deck,
      flashcards: deck.flashcards.map((card) => {
        const { flashcardProgresses, ...rest } = card.flashcard;

        return { ...rest, flashcardProgress: flashcardProgresses[0] };
      }),
    };
  }

  async createDeck(userId: string, createDeckDto: CreateDeckDto) {
    try {
      return await this.databaseService.deck.create({
        data: { ...createDeckDto, ownerId: userId },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          `You already have a deck named ${createDeckDto.name}`,
        );
      }
      throw error;
    }
  }

  async updateDeck(id: string, updateDeckDto: UpdateDeckDto) {
    try {
      return await this.databaseService.deck.update({
        where: { id },
        data: updateDeckDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          `You already have a deck named ${updateDeckDto.name}`,
        );
      }
      throw error;
    }
  }

  async deleteDeck(id: string) {
    try {
      return await this.databaseService.deck.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Deck with ${id} cannot be found`);
      }
      throw error;
    }
  }

  deleteDecks(userId: string, deckIds: string[]) {
    return this.databaseService.deck.deleteMany({
      where: {
        id: { in: deckIds },
        ownerId: userId,
      },
    });
  }

  async addFlashcardsToDeck({
    userId,
    deckId,
    flashcardIds,
  }: {
    userId: string;
    deckId: string;
    flashcardIds: string[];
  }) {
    const uniqueIds = [...new Set(flashcardIds)];

    const accessibleCards = await this.databaseService.flashcard.findMany({
      where: {
        id: { in: uniqueIds },
        OR: [{ ownerId: null }, { ownerId: userId }],
      },
      select: { id: true },
    });

    const accessibleIds = new Set(accessibleCards.map(({ id }) => id));
    const unavailableFlashcardIds = uniqueIds.filter(
      (id) => !accessibleIds.has(id),
    );

    if (accessibleCards.length === 0) {
      return { count: 0, unavailableFlashcardIds };
    }

    const { count } = await this.databaseService.deckFlashcard.createMany({
      data: accessibleCards.map(({ id }) => ({ flashcardId: id, deckId })),
      skipDuplicates: true,
    });

    return { count, unavailableFlashcardIds };
  }

  async createAndAddFlashcard({
    userId,
    deckId,
    flashcard,
  }: {
    userId: string;
    deckId: string;
    flashcard: CreateFlashcardDto;
  }) {
    return this.databaseService.flashcard.create({
      data: { ownerId: userId, ...flashcard, decks: { create: { deckId } } },
    });
  }

  async removeFlashcardsFromDeck({
    deckId,
    flashcardIds,
  }: {
    deckId: string;
    flashcardIds: string[];
  }) {
    return this.databaseService.deckFlashcard.deleteMany({
      where: {
        deckId,
        flashcardId: { in: flashcardIds },
      },
    });
  }
}
