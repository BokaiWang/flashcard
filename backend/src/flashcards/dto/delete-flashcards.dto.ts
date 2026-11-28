import { ArrayNotEmpty, ArrayUnique, IsArray, IsString } from 'class-validator';

export class DeleteFlashcardsDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  flashcardIds: string[];
}
