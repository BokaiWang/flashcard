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

  async markEmailVerified(id: string, email: string) {
    const { count } = await this.databaseService.user.updateMany({
      where: { id, email, emailVerifiedAt: null },
      data: { emailVerifiedAt: new Date() },
    });
    return count === 1;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const { email, ...profile } = updateUserDto;
    if (email === undefined) {
      return this.databaseService.user.update({
        where: { id },
        data: profile,
        omit: { password: true },
      });
    }

    return this.databaseService.$transaction(async (transaction) => {
      const current = await transaction.user.findUniqueOrThrow({
        where: { id },
        select: { email: true },
      });
      const emailChanged = current.email !== email;
      const updated = await transaction.user.update({
        where: { id, email: current.email },
        data: {
          ...profile,
          ...(emailChanged ? { email, emailVerifiedAt: null } : {}),
        },
        omit: { password: true },
      });
      if (emailChanged) {
        await transaction.emailVerification.updateMany({
          where: { userId: id },
          data: { expiresAt: new Date() },
        });
      }
      return updated;
    });
  }

  async remove(id: string) {
    return this.databaseService.user.delete({
      where: { id },
      omit: { password: true },
    });
  }
}
