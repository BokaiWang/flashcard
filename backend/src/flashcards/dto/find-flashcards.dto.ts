import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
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

  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsOptional()
  @IsBoolean()
  dueOnly?: boolean;

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  ratio?: number;
}
