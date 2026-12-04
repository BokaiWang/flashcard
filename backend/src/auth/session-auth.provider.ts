import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  SessionCookieProvider,
  type SessionRecord,
} from '@nestjs/authentication';
import { UsersService } from '../users/users.service.js';
import { User } from '../users/entities/user.entity.js';

@Injectable()
export class SessionAuth extends SessionCookieProvider<User> {
  constructor(
    private readonly usersService: UsersService,
    registry: AuthenticationRegistry,
  ) {
    super();
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called for every request with a live session cookie.
  // Returning null (the user was deleted) ends the session.
  async validate(session: SessionRecord) {
    const user = await this.usersService.findOneById(session.userId);
    if (!user) {
      return null;
    }
    return {
      email: user.email,
      lastName: user.lastName,
      firstName: user.firstName,
      id: user.id,
      emailVerifiedAt: user.emailVerifiedAt,
    };
  }
}
