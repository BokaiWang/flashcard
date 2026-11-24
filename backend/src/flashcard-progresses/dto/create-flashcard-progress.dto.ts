import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { LearningState } from '../../types.js';

export class CreateFlashcardProgressDto {
  @IsString()
  flashcardId: string;

  @IsEnum(LearningState)
  learningState: LearningState;

  @IsInt()
  @IsOptional()
  incorrectCount: number;

  @IsInt()
  @IsOptional()
  correctCount: number;

  @IsInt()
  @IsOptional()
  interval: number;
}
