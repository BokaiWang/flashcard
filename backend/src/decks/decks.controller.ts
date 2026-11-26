import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { DecksService } from './decks.service.js';
import { CreateDeckDto } from './dto/create-deck.dto.js';
import { UpdateDeckDto } from './dto/update-deck.dto.js';
import { DeleteDecksDto } from './dto/delete-decks.dto.js';
import { AuthorizationService, Can } from '@nestjs/authorization';
import { DecksPolicy } from './decks-policy.js';
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { type AuthenticatedUser } from '../auth/types.js';
import { AddFlashcardsToDeckDto } from './dto/add-flashcards-to-deck.dto.js';
import { CreateFlashcardDto } from '../flashcards/dto/create-flashcard.dto.js';
import { DeleteDeckFlashcardsDto } from './dto/delete-deck-flashcards.dto.js';
import { CloneDecksDto } from './dto/clone-decks.dto.js';

@Controller('decks')
export class DecksController {
  constructor(
    private readonly decksService: DecksService,
    private readonly authorizationService: AuthorizationService,
  ) {}

  @Get()
  @Authenticate({ optional: true })
  @Can.Anyone()
  findAll(@CurrentUser() user?: AuthenticatedUser) {
    return this.decksService.findAllDecks(user?.id);
  }

  @Post('clone')
  @Can(DecksPolicy, 'create')
  cloneDecks(
    @CurrentUser() user: AuthenticatedUser,
    @Body() cloneDecksDto: CloneDecksDto,
  ) {
    return this.decksService.cloneDecks({
      userId: user.id,
      deckIds: cloneDecksDto.deckIds,
    });
  }

  @Get(':id')
  @Can.Anyone()
  async findOne(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
  ) {
    const deck = await this.decksService.findOneDeck(id, user.id);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    await this.authorizationService.authorize(
      DecksPolicy,
      'readOneDeck',
      user,
      deck,
    );

    return deck;
  }

  @Post()
  @Can(DecksPolicy, 'create')
  async create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() createDeckDto: CreateDeckDto,
  ) {
    return this.decksService.createDeck(user.id, createDeckDto);
  }

  @Post('bulk-delete')
  @Can(DecksPolicy, 'deleteMany')
  deleteMany(
    @CurrentUser() user: AuthenticatedUser,
    @Body() { deckIds }: DeleteDecksDto,
  ) {
    return this.decksService.deleteDecks(user.id, deckIds);
  }

  @Patch(':id')
  @Can.Anyone()
  async update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() updateDeckDto: UpdateDeckDto,
  ) {
    const deck = await this.decksService.findOneDeck(id);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    await this.authorizationService.authorize(
      DecksPolicy,
      'update',
      user,
      deck,
    );
    return this.decksService.updateDeck({
      deckId: id,
      userId: user.id,
      updateDeckDto,
    });
  }

  @Delete(':id')
  @Can.Anyone()
  async delete(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
  ) {
    const deck = await this.decksService.findOneDeck(id);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }

    await this.authorizationService.authorize(
      DecksPolicy,
      'delete',
      user,
      deck,
    );
    return this.decksService.deleteDeck(id);
  }

  @Post(':id/flashcards')
  @Can.Anyone()
  async addFlashcardsToDeck(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() addFlashcardsToDeck: AddFlashcardsToDeckDto,
  ) {
    const deck = await this.decksService.findOneDeck(id);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }
    await this.authorizationService.authorize(
      DecksPolicy,
      'update',
      user,
      deck,
    );

    return this.decksService.addFlashcardsToDeck({
      userId: user.id,
      deckId: id,
      flashcardIds: addFlashcardsToDeck.flashcardIds,
    });
  }

  @Post(':id/flashcards/create-and-add')
  @Can.Anyone()
  async createAndAddFlashcard(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() createFlashcardDto: CreateFlashcardDto,
  ) {
    const deck = await this.decksService.findOneDeck(id);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }
    await this.authorizationService.authorize(
      DecksPolicy,
      'update',
      user,
      deck,
    );

    return this.decksService.createAndAddFlashcard({
      userId: user.id,
      deckId: id,
      flashcard: createFlashcardDto,
    });
  }

  @Post(':id/flashcards/bulk-remove')
  @Can.Anyone()
  async removeFlashcardsFromDeck(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() deleteDeckFlashcards: DeleteDeckFlashcardsDto,
  ) {
    const deck = await this.decksService.findOneDeck(id);
    if (!deck) {
      throw new NotFoundException('Deck not found');
    }
    await this.authorizationService.authorize(
      DecksPolicy,
      'update',
      user,
      deck,
    );

    return this.decksService.removeFlashcardsFromDeck({
      deckId: id,
      flashcardIds: deleteDeckFlashcards.flashcardIds,
    });
  }
}
