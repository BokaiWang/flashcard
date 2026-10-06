import { CreateDeckDto } from './createDeck.dto.js';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateDeckDto extends PartialType(CreateDeckDto) {}
