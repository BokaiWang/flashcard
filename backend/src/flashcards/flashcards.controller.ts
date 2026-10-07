import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

@Controller('flashcards')
export class FlashcardsController {
  @Get()
  findAll() {
    return "I'm going to return flashcards";
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return "I'm going to return a flashcard";
  }

  @Post()
  create(@Body() flashcard: object) {
    return "I'm going to create a flashcard";
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() flashcard: object) {
    return "I'm going to update a flashcard";
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return "I'm going to delete a flashcard";
  }
}
