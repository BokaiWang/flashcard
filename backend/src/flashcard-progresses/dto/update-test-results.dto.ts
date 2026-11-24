import { IsBoolean, IsString } from 'class-validator';

export class UpdateTestResultDto {
  @IsString()
  flashcardId: string;

  @IsBoolean()
  isCorrect: boolean;
}
