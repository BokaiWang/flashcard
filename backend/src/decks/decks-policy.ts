import { Policy } from '@nestjs/authorization';
import { type AuthenticatedUser } from '../auth/types.js';

interface Deck {
  id: string;
  ownerId: string | null;
}

@Policy()
export class DecksPolicy {
  create(user: AuthenticatedUser | null) {
    return user !== null;
  }

  readOneDeck(user: AuthenticatedUser | null, deck: Deck) {
    return deck.ownerId === null || deck.ownerId === user?.id;
  }

  update(user: AuthenticatedUser | null, deck: Deck) {
    return user !== null && deck.ownerId === user.id;
  }

  delete(user: AuthenticatedUser | null, deck: Deck) {
    return user !== null && deck.ownerId === user.id;
  }

  deleteMany(user: AuthenticatedUser | null) {
    return user !== null;
  }
}
