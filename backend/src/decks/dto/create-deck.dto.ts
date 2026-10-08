import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateDeckDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @IsString()
  ownerId?: string;
}
