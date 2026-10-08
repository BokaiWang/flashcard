import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { DecksService } from './decks.service.js';
import { CreateDeckDto } from './dto/create-deck.dto.js';
import { UpdateDeckDto } from './dto/update-deck.dto.js';

@Controller('decks')
export class DecksController {
  constructor(private readonly decksService: DecksService) {}

  @Get()
  findAll(@Query('userId') userId: string) {
    return this.decksService.findAllDecks(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.decksService.findOneDeck(id);
  }

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createDeckDto: CreateDeckDto) {
    return this.decksService.createDeck(createDeckDto);
  }

  @Patch(':id')
  @UsePipes(ValidationPipe)
  update(@Param('id') id: string, @Body() updateDeckDto: UpdateDeckDto) {
    return this.decksService.updateDeck(id, updateDeckDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.decksService.deleteDeck(id);
  }
}
