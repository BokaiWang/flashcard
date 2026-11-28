import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}
  async create(createUserDto: CreateUserDto) {
    return this.databaseService.user.create({
      data: createUserDto,
      omit: { password: true },
    });
  }

  async findOneById(id: string) {
    return this.databaseService.user.findUnique({
      where: { id },
      omit: {
        password: true,
      },
    });
  }

  async findOneByEmail(email: string) {
    return this.databaseService.user.findUnique({ where: { email } });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    return this.databaseService.user.update({
      where: { id },
      data: updateUserDto,
      omit: { password: true },
    });
  }

  async remove(id: string) {
    return this.databaseService.user.delete({
      where: { id },
      omit: { password: true },
    });
  }
}
