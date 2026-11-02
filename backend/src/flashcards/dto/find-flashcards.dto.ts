import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Mode } from '../../types.js';

export class FindFlashcardsDto {
  @IsString()
  @IsNotEmpty()
  deckId: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  cardCount: number;

  @IsEnum(Mode)
  mode: Mode;

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  ratio?: number;
}
