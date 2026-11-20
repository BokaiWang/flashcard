import { useIsMobile } from "@/hooks/use-mobile";
import {
  flashcardSchema,
  type FlashcardSchema,
} from "@/schemas/flashcard.schema";
import type { CardListItem } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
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

const toFormValues = (card: CardListItem): FlashcardSchema => ({
  word: card.word,
  pronunciation: card.pronunciation,
  meaning: card.meaning,
  wordType: card.wordType,
  pitchAccent: card.pitchAccent,
  example: card.example,
  cloze: card.cloze,
});

const CardDetails = ({
  card,
  open,
  onOpenChange,
  onSave,
  onDelete,
}: CardDetailsProps) => {
  const isMobile = useIsMobile();
  const [isEditing, setIsEditing] = useState(false);
  const { control, handleSubmit, reset } = useForm<FlashcardSchema>({
    resolver: zodResolver(flashcardSchema),
    mode: "onSubmit",
    defaultValues: toFormValues(card),
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      reset(toFormValues(card));
      setIsEditing(false);
    }
    onOpenChange(nextOpen);
  };

  const cancelEditing = () => {
    reset(toFormValues(card));
    setIsEditing(false);
  };

  const submitChanges: SubmitHandler<FlashcardSchema> = (flashcard) => {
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
          control={control}
          formId={CARD_DETAILS_FORM_ID}
          handleSubmit={handleSubmit}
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
        control={control}
        formId={CARD_DETAILS_FORM_ID}
        handleSubmit={handleSubmit}
        isEditing={isEditing}
        onSubmit={submitChanges}
      />
    </CardDetailsDesktop>
  );
};

export default CardDetails;
