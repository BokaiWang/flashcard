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
import { FlashcardProgressesService } from './flashcard-progresses.service.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';
import { UpdateFlashcardProgressDto } from './dto/update-flashcard-progress.dto.js';
import { Can } from '@nestjs/authorization';

@Controller('flashcard-progresses')
export class FlashcardProgressesController {
  constructor(
    private readonly flashcardProgressesService: FlashcardProgressesService,
  ) {}
  @Get()
  @Can.Anyone()
  findAll(@Query('userId') userId: string) {
    return this.flashcardProgressesService.findAllFlashcardProgresses(userId);
  }

  @Get(':cardId')
  @Can.Anyone()
  findOne(@Param('cardId') cardId: string, @Query('userId') userId: string) {
    return this.flashcardProgressesService.findUniqueFlashcardProgress({
      userId,
      cardId,
    });
  }

  @Post()
  @Can.Anyone()
  create(
    @Body()
    createManyFlashcardProgressesDto: {
      progresses: CreateFlashcardProgressDto[];
    },
  ) {
    return this.flashcardProgressesService.createManyFlashcardProgresses(
      createManyFlashcardProgressesDto,
    );
  }

  @Patch()
  @Can.Anyone()
  update(
    @Body()
    updateFlashcardProgressDto: {
      progresses: UpdateFlashcardProgressDto[];
    },
  ) {
    return this.flashcardProgressesService.updateFlashcardProgress(
      updateFlashcardProgressDto,
    );
  }

  @Delete(':cardId')
  @Can.Anyone()
  delete(@Param('cardId') cardId: string, @Query('userId') userId: string) {
    return this.flashcardProgressesService.deleteFlashcardProgress({
      userId,
      cardId,
    });
  }
}
