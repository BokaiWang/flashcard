-- DropForeignKey
ALTER TABLE "DeckFlashcard" DROP CONSTRAINT "DeckFlashcard_deckId_fkey";

-- DropForeignKey
ALTER TABLE "DeckFlashcard" DROP CONSTRAINT "DeckFlashcard_flashcardId_fkey";

-- AddForeignKey
ALTER TABLE "DeckFlashcard" ADD CONSTRAINT "DeckFlashcard_flashcardId_fkey" FOREIGN KEY ("flashcardId") REFERENCES "Flashcard"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DeckFlashcard" ADD CONSTRAINT "DeckFlashcard_deckId_fkey" FOREIGN KEY ("deckId") REFERENCES "Deck"("id") ON DELETE CASCADE ON UPDATE CASCADE;
