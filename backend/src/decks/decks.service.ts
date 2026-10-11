import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import {
  type DeckCreateInput,
  type DeckUpdateInput,
} from '../generated/prisma/models/Deck.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class DecksService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAllDecks(userId: string) {
    // Get system-owned and user's decks
    return this.databaseService.deck.findMany({
      where: {
        OR: [
          { ownerId: null },
          ...(userId !== 'guest' ? [{ ownerId: userId }] : []),
        ],
      },
    });
  }

  async findOneDeck(deckId: string) {
    const deck = await this.databaseService.deck.findUnique({
      where: { id: deckId },
      include: {
        flashcards: {
          include: {
            flashcard: {
              include: {
                flashcardProgresses: { where: { userId: 'guest' } },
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

  async createDeck(createDeckDto: DeckCreateInput) {
    try {
      return await this.databaseService.deck.create({
        data: createDeckDto,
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

  async updateDeck(id: string, updateDeckDto: DeckUpdateInput) {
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
}
