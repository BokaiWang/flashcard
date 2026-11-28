import { ArrayNotEmpty, ArrayUnique, IsArray, IsString } from 'class-validator';

export class CloneFlashcardsDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  flashcardIds: string[];
}
