import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { UsersService } from '../users/users.service.js';
import { PasswordHasher } from '@nestjs/authentication';
import { SignInDto } from './dto/sign-in.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async signUp(createAuthDto: CreateAuthDto) {
    const { email, password } = createAuthDto;
    const found = await this.usersService.findOneByEmail(email);
    if (found) {
      throw new ConflictException('The email has been taken!');
    }
    const passwordHash = await this.passwordHasher.hash(password);
    const user = await this.usersService.create({
      ...createAuthDto,
      password: passwordHash,
    });

    this.signIn({ email: user.email, password: user.password! });

    return user;
  }

  async signIn(signInDto: SignInDto) {
    const { email, password } = signInDto;

    const user = await this.usersService.findOneByEmail(email);

    if (!user) {
      throw new NotFoundException('The email or password is incorrect!');
    }
    const valid = await this.passwordHasher.verify(password, user.password);

    if (!valid) {
      throw new NotFoundException('The email or password is incorrect!');
    }

    return user;
  }
}
