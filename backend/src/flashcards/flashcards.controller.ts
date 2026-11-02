import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateFlashcardDto } from './dto/create-flashcard.dto.js';
import { UpdateFlashcardDto } from './dto/update-flashcard.dto.js';
import { FlashcardsService } from './flashcards.service.js';
import { Can } from '@nestjs/authorization';
import { CurrentUser } from '@nestjs/authentication';
import { type AuthenticatedUser } from '../decks/decks-policy.js';
import { FindFlashcardsDto } from './dto/find-flashcards.dto.js';

@Controller('flashcards')
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get()
  @Can.Anyone()
  findAll(
    @CurrentUser() user: AuthenticatedUser,
    @Query() query: FindFlashcardsDto,
  ) {
    return this.flashcardsService.findAllFlashcards({
      userId: user.id,
      ...query,
    });
  }

  @Get(':id')
  @Can.Anyone()
  findOne(@Param('id') id: string) {
    return this.flashcardsService.findOneFlashcard(id);
  }

  @Post()
  @Can.Anyone()
  create(@Body() flashcard: CreateFlashcardDto) {
    return this.flashcardsService.createFlashcard(flashcard);
  }

  @Patch(':id')
  @Can.Anyone()
  update(@Param('id') id: string, @Body() flashcard: UpdateFlashcardDto) {
    return this.flashcardsService.updateFlashcard(id, flashcard);
  }

  @Delete(':id')
  @Can.Anyone()
  delete(@Param('id') id: string) {
    return this.flashcardsService.deleteFlashcard(id);
  }
}
