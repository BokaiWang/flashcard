import { useIsMobile } from "@/hooks/use-mobile";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";
import type { CardListItem } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CardDetailsActions from "./CardDetailsActions";
import CardDetailsBody from "./CardDetailsBody";
import CardDetailsDesktop from "./CardDetailsDesktop";
import CardDetailsMobile from "./CardDetailsMobile";
import {
  deleteFlashcard,
  updateFlashcard,
} from "@/apiServices/flashcard.apiServices";
import { toast } from "@/components/ui/toast";

const CARD_DETAILS_FORM_ID = "card-details-edit-form";

interface CardDetailsProps {
  card: CardListItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  readOnly?: boolean;
}

const CardDetails = ({
  card,
  open,
  onOpenChange,
  readOnly = false,
}: CardDetailsProps) => {
  const isMobile = useIsMobile();
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();
  const canManageCard = !readOnly && card.source === "My Card";

  const finishMutation = () => {
    queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
    setIsEditing(false);
    onOpenChange(false);
  };
  const { mutate: updateCard, isPending: isUpdating } = useMutation({
    mutationFn: updateFlashcard,
    onSuccess: finishMutation,
    onError: () =>
      toast.add({
        type: "error",
        description: "Couldn't save the card. Please try again.",
      }),
  });
  const { mutate: deleteCard, isPending: isDeleting } = useMutation({
    mutationFn: deleteFlashcard,
    onSuccess: finishMutation,
    onError: () =>
      toast.add({
        type: "error",
        description: "Couldn't delete the card. Please try again.",
      }),
  });
  const isPending = isUpdating || isDeleting;

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    if (!nextOpen) {
      setIsEditing(false);
    }
    onOpenChange(nextOpen);
  };

  const cancelEditing = () => {
    setIsEditing(false);
  };

  const submitChanges = (flashcard: FlashcardSchema) => {
    if (canManageCard && !isPending) updateCard({ cardId: card.id, flashcard });
  };

  const actions = canManageCard ? (
    <CardDetailsActions
      cardId={card.id}
      formId={CARD_DETAILS_FORM_ID}
      isEditing={isEditing}
      isPending={isPending}
      onCancel={cancelEditing}
      onDelete={(cardId) => {
        if (!isPending) deleteCard(cardId);
      }}
      onEdit={() => setIsEditing(true)}
    />
  ) : null;

  if (isMobile) {
    return (
      <CardDetailsMobile
        open={open}
        source={card.source}
        actions={actions}
        onOpenChange={handleOpenChange}
      >
        <CardDetailsBody
          card={card}
          formId={CARD_DETAILS_FORM_ID}
          isEditing={isEditing}
          onSubmit={submitChanges}
        />
      </CardDetailsMobile>
    );
  }

  return (
    <CardDetailsDesktop
      open={open}
      source={card.source}
      actions={actions}
      onOpenChange={handleOpenChange}
    >
      <CardDetailsBody
        card={card}
        formId={CARD_DETAILS_FORM_ID}
        isEditing={isEditing}
        onSubmit={submitChanges}
      />
    </CardDetailsDesktop>
  );
};

export default CardDetails;
