import { PartialType } from '@nestjs/mapped-types';
import { CreateFlashcardProgressDto } from './create-flashcard-progress.dto.js';

export class UpdateFlashcardProgressDto extends PartialType(
  CreateFlashcardProgressDto,
) {}
