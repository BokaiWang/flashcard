import { ArrayNotEmpty, ArrayUnique, IsArray, IsString } from "class-validator";

export class DeleteDeckFlashcardsDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  flashcardIds: string[];
}