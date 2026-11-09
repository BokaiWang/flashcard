import { Policy } from '@nestjs/authorization';
import { type AuthenticatedUser } from '../auth/types.js';

@Policy()
export class FlashcardProgressesPolicy {
  read(user: AuthenticatedUser | null) {
    return user !== null;
  }

  save(user: AuthenticatedUser | null) {
    return user !== null;
  }

  update(user: AuthenticatedUser | null) {
    return user !== null;
  }

  delete(user: AuthenticatedUser | null) {
    return user !== null;
  }
}
