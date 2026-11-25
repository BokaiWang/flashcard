import { CreateDeckDto } from './create-deck.dto.js';
import { PickType } from '@nestjs/mapped-types';

export class UpdateDeckDto extends PickType(CreateDeckDto, ['name'] as const) {}
