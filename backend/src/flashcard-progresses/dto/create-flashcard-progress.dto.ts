import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { LearningState } from '../../types.js';

export class CreateFlashcardProgressDto {
  @IsString()
  userId: string;

  @IsString()
  flashcardId: string;

  @IsEnum(LearningState)
  learningState: LearningState;

  @IsInt()
  @IsOptional()
  incorrect: number;

  @IsInt()
  @IsOptional()
  correct: number;

  @IsInt()
  @IsOptional()
  interval: number;
}
