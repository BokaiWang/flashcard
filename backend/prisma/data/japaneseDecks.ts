import { type DeckType } from '../../src/types.js';
import { n5Flashcards } from './n5_vocab.js';
import { n4Flashcards } from './n4_vocab.js';
import { n3Flashcards } from './n3_vocab.js';

export const JapaneseDecks: { [key: string]: DeckType } = {
  N5: {
    id: 'N5',
    name: 'Japanese N5 Vocabulary',
    flashcards: n5Flashcards,
  },
  N4: {
    id: 'N4',
    name: 'Japanese N4 Vocabulary',
    flashcards: n4Flashcards,
  },
  N3: {
    id: 'N3',
    name: 'Japanese N3 Vocabulary',
    flashcards: n3Flashcards,
  },
  N2: {
    id: 'N2',
    name: 'Japanese N2 Vocabulary',
    flashcards: [],
  },
};
