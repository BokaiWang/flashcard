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

@Controller('flashcards')
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get()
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
  findOne(@Param('id') id: string) {
    return this.flashcardsService.findOneFlashcard(id);
  }

  @Post()
  create(@Body() flashcard: CreateFlashcardDto) {
    return this.flashcardsService.createFlashcard(flashcard);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() flashcard: UpdateFlashcardDto) {
    return this.flashcardsService.updateFlashcard(id, flashcard);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.flashcardsService.deleteFlashcard(id);
  }
}
