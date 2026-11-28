import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { FlashcardProgressesService } from './flashcard-progresses.service.js';
import { CreateFlashcardProgressDto } from './dto/create-flashcard-progress.dto.js';
import { UpdateFlashcardProgressDto } from './dto/update-flashcard-progress.dto.js';
import { Can } from '@nestjs/authorization';
import { CurrentUser } from '@nestjs/authentication';
import { FlashcardProgressesPolicy } from './flashcard-progresses-policy.js';
import { type AuthenticatedUser } from '../auth/types.js';
import { UpdateTestResultDto } from './dto/update-test-results.dto.js';

@Controller('flashcard-progresses')
export class FlashcardProgressesController {
  constructor(
    private readonly flashcardProgressesService: FlashcardProgressesService,
  ) {}

  @Get()
  @Can(FlashcardProgressesPolicy, 'read')
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.flashcardProgressesService.findAllFlashcardProgresses(user.id);
  }

  @Get(':cardId')
  @Can(FlashcardProgressesPolicy, 'read')
  findOne(
    @CurrentUser() user: AuthenticatedUser,
    @Param('cardId') cardId: string,
  ) {
    return this.flashcardProgressesService.findUniqueFlashcardProgress({
      userId: user.id,
      cardId,
    });
  }

  @Post()
  @Can(FlashcardProgressesPolicy, 'save')
  save(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    createManyFlashcardProgressesDto: {
      deckId: string;
      progresses: CreateFlashcardProgressDto[];
    },
  ) {
    return this.flashcardProgressesService.saveManyFlashcardProgresses({
      ...createManyFlashcardProgressesDto,
      userId: user.id,
    });
  }

  @Patch()
  @Can(FlashcardProgressesPolicy, 'update')
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    updateFlashcardProgressDto: {
      progresses: UpdateFlashcardProgressDto[];
    },
  ) {
    return this.flashcardProgressesService.updateFlashcardProgress({
      ...updateFlashcardProgressDto,
      userId: user.id,
    });
  }

  @Patch('test-results')
  @Can(FlashcardProgressesPolicy, 'update')
  updateTestResults(
    @CurrentUser() user: AuthenticatedUser,
    @Body()
    testResults: UpdateTestResultDto[],
  ) {
    return this.flashcardProgressesService.updateTestResultsService({
      userId: user.id,
      testResults,
    });
  }

  @Delete(':cardId')
  @Can(FlashcardProgressesPolicy, 'delete')
  delete(
    @CurrentUser() user: AuthenticatedUser,
    @Param('cardId') cardId: string,
  ) {
    return this.flashcardProgressesService.deleteFlashcardProgress({
      userId: user.id,
      cardId,
    });
  }
}
