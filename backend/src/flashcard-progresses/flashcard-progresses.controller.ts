import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { FlashcardProgressesService } from './flashcard-progresses.service.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';
import { UpdateFlashcardProgressDto } from './dto/update-flashcard-progress.dto.js';

@Controller('flashcard-progresses')
export class FlashcardProgressesController {
  constructor(
    private readonly flashcardProgressesService: FlashcardProgressesService,
  ) {}
  @Get()
  findAll(@Query('userId') userId: string) {
    return this.flashcardProgressesService.findAllFlashcardProgresses(userId);
  }

  @Get(':cardId')
  findOne(@Param('cardId') cardId: string, @Query('userId') userId: string) {
    return this.flashcardProgressesService.findUniqueFlashcardProgress({
      userId,
      cardId,
    });
  }

  @Post()
  @UsePipes(ValidationPipe)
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

  @Patch(':cardId')
  @UsePipes(ValidationPipe)
  update(
    @Param('cardId') cardId: string,
    @Query('userId') userId: string,
    @Body() updateFlashcardProgressDto: UpdateFlashcardProgressDto,
  ) {
    return this.flashcardProgressesService.updateFlashcardProgress(
      userId,
      cardId,
      updateFlashcardProgressDto,
    );
  }

  @Delete(':cardId')
  delete(@Param('cardId') cardId: string, @Query('userId') userId: string) {
    return this.flashcardProgressesService.deleteFlashcardProgress({
      userId,
      cardId,
    });
  }
}
