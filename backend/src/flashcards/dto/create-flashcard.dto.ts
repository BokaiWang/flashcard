import { IsInt, IsString } from 'class-validator';

export class CreateFlashcardDto {
  @IsString()
  word: string;

  @IsString()
  pronunciation: string;

  @IsString()
  meaning: string;

  @IsString()
  wordType: string;

  @IsInt()
  pitchAccent: number;

  @IsString()
  example: string;

  @IsString()
  cloze: string;
}
