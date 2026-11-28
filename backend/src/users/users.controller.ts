import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  ForbiddenException,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { Can } from '@nestjs/authorization';
import { CurrentUser } from '@nestjs/authentication';
import { type AuthenticatedUser } from '../auth/types.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('current-user')
  @Can.Anyone()
  findCurrentUser(@CurrentUser() user: AuthenticatedUser) {
    return this.usersService.findOneById(user.id);
  }

  @Get(':id')
  @Can.Anyone()
  findOne(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    this.assertOwnAccount(user, id);
    return this.usersService.findOneById(id);
  }

  @Patch(':id')
  @Can.Anyone()
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    this.assertOwnAccount(user, id);
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Can.Anyone()
  remove(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    this.assertOwnAccount(user, id);
    return this.usersService.remove(id);
  }

  private assertOwnAccount(user: AuthenticatedUser, id: string) {
    if (user.id !== id) {
      throw new ForbiddenException('You can only access your own account.');
    }
  }
}
