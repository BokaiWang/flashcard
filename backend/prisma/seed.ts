import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { JapaneseDecks } from './data/japaneseDecks.js';
import { n5Flashcards } from './data/n5_vocab.js';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  // Clear old data first
  await prisma.deck.deleteMany();
  await prisma.flashcard.deleteMany();

  // create decks
  await prisma.deck.createMany({
    data: Object.values(JapaneseDecks).map(({ id, name }) => {
      return { id, name };
    }),
  });
  // create n5 flashcards
  await prisma.flashcard.createMany({
    data: Object.values(n5Flashcards).map(({ learningState, ...card }) => {
      return {
        ...card,
      };
    }),
  });

  await prisma.deckFlashcard.createMany({
    data: n5Flashcards.map(({ id }) => ({
      flashcardId: id,
      deckId: JapaneseDecks.N5.id,
    })),
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
