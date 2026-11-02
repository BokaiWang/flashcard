import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { JapaneseDecks } from './data/japaneseDecks.js';
import { n5Flashcards } from './data/n5_vocab.js';
import { PasswordHasher } from '@nestjs/authentication';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const passwordHasher = new PasswordHasher();

async function main() {
  // Clear old data first
  await prisma.deckFlashcard.deleteMany();
  await prisma.flashcardProgress.deleteMany();
  await prisma.deck.deleteMany();
  await prisma.flashcard.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await passwordHasher.hash('john123456');

  // create users
  const user = await prisma.user.create({
    data: {
      email: 'john@gmail.com',
      firstName: 'John',
      lastName: 'Doe',
      password: passwordHash,
    },
  });
  // create decks
  await prisma.deck.createMany({
    data: Object.values(JapaneseDecks).map(({ id, name }) => {
      return { id, name };
    }),
  });
  // create n5 flashcards
  await prisma.flashcard.createMany({
    data: Object.values(n5Flashcards).map((card) => {
      return {
        ...card,
      };
    }),
  });

  // create n5 flashcards and n5 deck relationship
  await prisma.deckFlashcard.createMany({
    data: n5Flashcards.map(({ id }) => ({
      flashcardId: id,
      deckId: JapaneseDecks.N5.id,
    })),
  });

  // create flashcard progress entries
  await prisma.flashcardProgress.createMany({
    data: n5Flashcards
      .filter(({ id }) => +id <= 10)
      .map(({ id }) => ({ flashcardId: id, userId: user.id })),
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
