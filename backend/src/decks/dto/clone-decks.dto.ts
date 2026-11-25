import { ArrayNotEmpty, ArrayUnique, IsArray, IsString } from 'class-validator';

export class CloneDecksDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  deckIds: string[];
}
