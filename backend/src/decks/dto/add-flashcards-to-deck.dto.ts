import { ArrayNotEmpty, IsArray, IsString } from 'class-validator';

export class AddFlashcardsToDeckDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  flashcardIds: string[];
}
