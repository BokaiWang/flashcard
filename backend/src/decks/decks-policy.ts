import { Policy } from '@nestjs/authorization';

export interface AuthenticatedUser {
  id: string;
}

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
}
