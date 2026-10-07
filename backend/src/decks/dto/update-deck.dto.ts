import { CreateDeckDto } from './create-deck.dto.js';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateDeckDto extends PartialType(CreateDeckDto) {}
