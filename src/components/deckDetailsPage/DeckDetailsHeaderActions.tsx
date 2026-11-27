import { cloneDecks } from "@/apiServices/deck.apiServices";
import AddCardsDialog from "@/components/addCardsDialog/AddCardsDialog";
import { Button } from "@/components/ui/button";
import type { DeckType } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { Copy } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "../ui/toast";
import LoadingDialog from "../common/LoadingDialog";

interface DeckDetailsHeaderActionsProps {
  deck: DeckType;
}

const DeckDetailsHeaderActions = ({ deck }: DeckDetailsHeaderActionsProps) => {
  const navigate = useNavigate();

  const { mutate: cloneDecksMutate, isPending: isCloning } = useMutation({
    mutationFn: cloneDecks,
    onSuccess: (data) => {
      navigate(`/decks/${data.clones[0].id}`);
      toast.add({
        type: "success",
        description: "Deck cloned successfully. You're viewing your copy",
      });
    },
    onError: () => {
      toast.add({
        title: "Failed",
        description: "Couldn't clone this deck. Please try again",
      });
    },
  });

  const cloneDeck = () => {
    cloneDecksMutate([deck.id]);
  };

  return (
    <>
      <LoadingDialog open={isCloning} />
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
