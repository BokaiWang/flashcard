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
import { Authenticate, CurrentUser } from '@nestjs/authentication';
import { FindFlashcardsDto } from './dto/find-flashcards.dto.js';
import { type AuthenticatedUser } from '../auth/types.js';
import { DeleteFlashcardsDto } from './dto/delete-flashcards.dto.js';
import { FlashcardsPolicy } from './flashcards-policy.js';
import { CloneFlashcardsDto } from './dto/clone-flashcards.dto.js';

@Controller('flashcards')
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get()
  @Authenticate({ optional: true })
  @Can.Anyone()
  findStudyFlashcards(
    @CurrentUser() user: AuthenticatedUser | null,
    @Query() query: FindFlashcardsDto,
  ) {
    return this.flashcardsService.findStudyFlashcards({
      ...query,
      userId: user?.id,
    });
  }

  @Get('all')
  @Can(FlashcardsPolicy, 'read')
  findAllFlashcards(@CurrentUser() user: AuthenticatedUser) {
    return this.flashcardsService.findAllFlashcards(user.id);
  }

  @Post('bulk-delete')
  @Can(FlashcardsPolicy, 'delete')
  deleteManyFlashcards(
    @CurrentUser() user: AuthenticatedUser,
    @Body() { flashcardIds }: DeleteFlashcardsDto,
  ) {
    return this.flashcardsService.deleteManyFlashcards(user.id, flashcardIds);
  }

  @Post('clone')
  @Can(FlashcardsPolicy, 'save')
  cloneFlashcards(
    @CurrentUser() user: AuthenticatedUser,
    @Body() { flashcardIds }: CloneFlashcardsDto,
  ) {
    return this.flashcardsService.cloneFlashcards({
      userId: user.id,
      flashcardIds,
    });
  }

  @Get(':id')
  @Can(FlashcardsPolicy, 'read')
  findOne(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.flashcardsService.findOneFlashcard(user.id, id);
  }

  @Post()
  @Can(FlashcardsPolicy, 'save')
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() flashcard: CreateFlashcardDto,
  ) {
    return this.flashcardsService.createFlashcard(user.id, flashcard);
  }

  @Patch(':id')
  @Can(FlashcardsPolicy, 'update')
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() flashcard: UpdateFlashcardDto,
  ) {
    return this.flashcardsService.updateFlashcard(user.id, id, flashcard);
  }

  @Delete(':id')
  @Can(FlashcardsPolicy, 'delete')
  delete(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.flashcardsService.deleteFlashcard(user.id, id);
  }
}
