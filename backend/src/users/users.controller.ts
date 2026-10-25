import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { Can } from '@nestjs/authorization';
import { CurrentUser } from '@nestjs/authentication';
import { type AuthenticatedUser } from '../decks/decks-policy.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Can.Anyone()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @Can.Anyone()
  findAll() {
    return this.usersService.findAll();
  }

  @Get('current-user')
  @Can.Anyone()
  findCurrentUser(@CurrentUser() user: AuthenticatedUser) {
    return this.usersService.findOneById(user.id);
  }

  @Get(':id')
  @Can.Anyone()
  findOne(@Param('id') id: string) {
    return this.usersService.findOneById(id);
  }

  @Patch(':id')
  @Can.Anyone()
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Can.Anyone()
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
