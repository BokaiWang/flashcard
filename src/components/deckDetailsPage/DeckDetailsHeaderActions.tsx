import AddCardsDialog from "@/components/addCardsDialog/AddCardsDialog";
import { Button } from "@/components/ui/button";
import type { DeckType } from "@/types";
import { Copy } from "lucide-react";

interface DeckDetailsHeaderActionsProps {
  deck: DeckType;
}

const DeckDetailsHeaderActions = ({ deck }: DeckDetailsHeaderActionsProps) => {
  const cloneDeck = () => {
    // TODO:(BE): Clone this deck when the clone endpoint is available.
    void deck.id;
  };

  return (
    <>
      <AddCardsDialog
        deckId={deck.id}
        deckName={deck.name}
        existingCardIds={deck.flashcards?.map((card) => card.id)}
      />
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-xl px-5"
        title="Deck cloning is not supported by the current API"
        onClick={cloneDeck}
      >
        <Copy className="size-5" />
        Clone Deck
      </Button>
    </>
  );
};

export default DeckDetailsHeaderActions;
