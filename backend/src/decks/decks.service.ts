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
    const { name } = createDeckDto;
    const existing = await this.databaseService.deck.findFirst({
      where: {
        name: name,
        OR: [{ ownerId: null }, { ownerId: userId }],
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException(`${name} is already in use`);
    }

    try {
      return await this.databaseService.deck.create({
        data: { ...createDeckDto, ownerId: userId },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(`${name} is already in use`);
      }
      throw error;
    }
  }

  async updateDeck({
    deckId,
    userId,
    updateDeckDto,
  }: {
    deckId: string;
    userId: string;
    updateDeckDto: UpdateDeckDto;
  }) {
    const { name } = updateDeckDto;

    const existing = await this.databaseService.deck.findFirst({
      where: {
        id: { not: deckId },
        name,
        OR: [{ ownerId: null }, { ownerId: userId }],
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException(`${name} is already in use`);
    }

    try {
      return await this.databaseService.deck.update({
        where: { id: deckId },
        data: { name },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(`${name} is already in use`);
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

  async cloneDecks({ userId, deckIds }: { userId: string; deckIds: string[] }) {
    const sourceIds = [...new Set(deckIds).values()];
    const accessibleDecks = await this.databaseService.deck.findMany({
      where: {
        id: { in: sourceIds },
        OR: [{ ownerId: null }, { ownerId: userId }],
      },
      select: {
        id: true,
        name: true,
        flashcards: {
          select: { flashcardId: true },
        },
      },
    });

    const accessibleDeckIds = new Set(accessibleDecks.map(({ id }) => id));
    const unavailableDeckIds = sourceIds.filter(
      (id) => !accessibleDeckIds.has(id),
    );
    const maxAttempts = 3;
    const plannedNames = new Set<string>();

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      plannedNames.clear();

      try {
        return await this.databaseService.$transaction(async (tx) => {
          const cloneInputs = [];

          for (const source of accessibleDecks) {
            const name = await this.getCloneName(
              tx,
              source.name,
              userId,
              plannedNames,
            );
            plannedNames.add(name);
            cloneInputs.push({ name, flashcards: source.flashcards });
          }

          const clones: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            ownerId: string | null;
          }[] = [];

          for (const { name, flashcards } of cloneInputs) {
            const clone = await tx.deck.create({
              data: {
                name,
                ownerId: userId,
                flashcards: { create: flashcards },
              },
            });

            clones.push(clone);
          }

          return { clones, unavailableDeckIds };
        });
      } catch (error) {
        if (
          !(error instanceof Prisma.PrismaClientKnownRequestError) ||
          error.code !== 'P2002'
        ) {
          throw error;
        }
      }
    }

    const conflicts = await this.databaseService.deck.findMany({
      where: {
        name: { in: [...plannedNames] },
        OR: [{ ownerId: null }, { ownerId: userId }],
      },
      select: { name: true },
    });
    const conflictingNames = [...new Set(conflicts.map(({ name }) => name))];

    throw new ConflictException({
      message:
        'Could not clone the selected decks because one or more of the generated names are already in use. Please try again.',
      conflictingNames,
    });
  }

  private async getCloneName(
    db: Prisma.TransactionClient,
    sourceName: string,
    userId: string,
    plannedNames: ReadonlySet<string>,
  ): Promise<string> {
    for (let copy = 1; ; copy += 1) {
      const suffix = copy === 1 ? ' (Copy)' : ` (Copy ${copy})`;
      const base = sourceName.slice(0, 100 - suffix.length).trimEnd();
      const name = `${base}${suffix}`;

      if (plannedNames.has(name)) continue;

      const existing = await db.deck.findFirst({
        where: {
          name,
          OR: [{ ownerId: null }, { ownerId: userId }],
        },
        select: { id: true },
      });

      if (!existing) return name;
    }
  }
}
