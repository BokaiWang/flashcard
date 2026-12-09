import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { DatabaseService } from '../database/database.service.js';
import { Prisma } from '../generated/prisma/client.js';

type VerifiedIdentityProfile = Pick<
  CreateUserDto,
  'email' | 'firstName' | 'lastName'
>;

export function normalizeEmail(email: string): string {
  return email.trim().normalize('NFC').toLowerCase();
}

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}
  async create(createUserDto: CreateUserDto) {
    return this.databaseService.user.create({
      data: { ...createUserDto, email: normalizeEmail(createUserDto.email) },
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
    return this.databaseService.user.findUnique({
      where: { email: normalizeEmail(email) },
    });
  }

  async findByIdentity(
    provider: string,
    subject: string,
  ): Promise<{ id: string } | null> {
    const identity = await this.databaseService.oAuthIdentity.findUnique({
      where: { provider_subject: { provider, subject } },
      select: { userId: true },
    });
    return identity ? { id: identity.userId } : null;
  }

  async linkIdentity(
    provider: string,
    subject: string,
    verifiedProfile: VerifiedIdentityProfile,
  ): Promise<{ id: string } | null> {
    const email = normalizeEmail(verifiedProfile.email);
    const link = () =>
      this.databaseService.$transaction(async (transaction) => {
        // Lock the email and verification status while linking the account.
        const [existing] = await transaction.$queryRaw<
          { id: string; emailVerifiedAt: Date | null }[]
        >`SELECT "id", "emailVerifiedAt" FROM "User" WHERE "email" = ${email} FOR UPDATE`;

        // brand-new account
        if (!existing) {
          return transaction.user.create({
            data: {
              ...verifiedProfile,
              email,
              emailVerifiedAt: new Date(),
              oauthIdentities: { create: { provider, subject } },
            },
            select: { id: true },
          });
        }

        // not verified yet
        if (!existing.emailVerifiedAt) return null;

        // Already signed up and verified
        const userId = existing.id;
        const linked = await transaction.oAuthIdentity.findUnique({
          where: { userId_provider: { userId, provider } },
          select: { subject: true },
        });
        if (linked) return linked.subject === subject ? { id: userId } : null;

        await transaction.oAuthIdentity.create({
          data: { provider, subject, userId },
        });
        return { id: userId };
      });

    try {
      return await link();
    } catch (error) {
      // A simultaneous first sign-in or password sign-up can win the insert.
      if (
        !(error instanceof Prisma.PrismaClientKnownRequestError) ||
        error.code !== 'P2002'
      ) {
        throw error;
      }
      return (await this.findByIdentity(provider, subject)) ?? link();
    }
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

    const normalizedEmail = normalizeEmail(email);
    return this.databaseService.$transaction(async (transaction) => {
      const current = await transaction.user.findUniqueOrThrow({
        where: { id },
        select: { email: true },
      });
      const emailChanged = current.email !== normalizedEmail;
      const updated = await transaction.user.update({
        where: { id, email: current.email },
        data: {
          ...profile,
          ...(emailChanged
            ? { email: normalizedEmail, emailVerifiedAt: null }
            : {}),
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

  async updatePassword(userId: string, passwordHash: string): Promise<void> {
    await this.databaseService.user.update({
      where: { id: userId },
      data: { password: passwordHash },
    });
  }

  async remove(id: string) {
    return this.databaseService.user.delete({
      where: { id },
      omit: { password: true },
    });
  }
}
