import { useIsMobile } from "@/hooks/use-mobile";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";
import type { CardListItem } from "@/types";
import { useState } from "react";
import CardDetailsActions from "./CardDetailsActions";
import CardDetailsBody from "./CardDetailsBody";
import CardDetailsDesktop from "./CardDetailsDesktop";
import CardDetailsMobile from "./CardDetailsMobile";

const CARD_DETAILS_FORM_ID = "card-details-edit-form";

interface CardDetailsProps {
  card: CardListItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (cardId: string, flashcard: FlashcardSchema) => void;
  onDelete: (cardId: string) => void;
}

const CardDetails = ({
  card,
  open,
  onOpenChange,
  onSave,
  onDelete,
}: CardDetailsProps) => {
  const isMobile = useIsMobile();
  const [isEditing, setIsEditing] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setIsEditing(false);
    }
    onOpenChange(nextOpen);
  };

  const cancelEditing = () => {
    setIsEditing(false);
  };

  const submitChanges = (flashcard: FlashcardSchema) => {
    console.log("submitted!");
    onSave(card.id, flashcard);
    setIsEditing(false);
  };

  if (isMobile) {
    return (
      <CardDetailsMobile
        open={open}
        source={card.source}
        actions={
          card.source === "My Card" ? (
            <CardDetailsActions
              cardId={card.id}
              formId={CARD_DETAILS_FORM_ID}
              isEditing={isEditing}
              onCancel={cancelEditing}
              onDelete={onDelete}
              onEdit={() => setIsEditing(true)}
            />
          ) : null
        }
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
      actions={
        card.source === "My Card" ? (
          <CardDetailsActions
            cardId={card.id}
            formId={CARD_DETAILS_FORM_ID}
            isEditing={isEditing}
            onCancel={cancelEditing}
            onDelete={onDelete}
            onEdit={() => setIsEditing(true)}
          />
        ) : null
      }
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
