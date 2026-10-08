import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateFlashcardDto {
  @IsString()
  id: string;

  @IsString()
  word: string;

  @IsString()
  pronunciation: string;

  @IsString()
  meaning: string;

  @IsString()
  wordType: string;

  @IsOptional()
  @IsInt()
  pitchAccent?: number;

  @IsString()
  example: string;

  @IsOptional()
  @IsString()
  cloze?: string;

  @IsString()
  ownerId: string;
}
