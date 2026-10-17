import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateFlashcardDto } from './dto/create-flashcard.dto.js';
import { UpdateFlashcardDto } from './dto/update-flashcard.dto.js';
import { FlashcardsService } from './flashcards.service.js';
import { Can } from '@nestjs/authorization';

@Controller('flashcards')
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get()
  @Can.Anyone()
  findAll(
    @Query('userId') userId: string,
    @Query('deckId') deckId: string,
    @Query('count', ParseIntPipe) count: number,
    @Query('mode') mode: 'REVIEW' | 'NEW' | 'MIXED' | 'TEST',
  ) {
    return this.flashcardsService.findAllFlashcards({
      userId,
      deckId,
      count,
      mode,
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
