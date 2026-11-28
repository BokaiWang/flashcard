import { ArrayNotEmpty, ArrayUnique, IsArray, IsString } from 'class-validator';

export class DeleteDecksDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  deckIds: string[];
}
