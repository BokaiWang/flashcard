import CardList from "@/components/cardsPage/CardList";
import type { DeckType } from "@/types";

interface DeckDetailsContentProps {
  deck: DeckType;
}

const DeckDetailsContent = ({ deck }: DeckDetailsContentProps) => (
  <section>
    <CardList
      key={deck.id}
      deckId={deck.id}
      flashcards={deck.flashcards ?? []}
    />
  </section>
);

export default DeckDetailsContent;
