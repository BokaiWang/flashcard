import CardForm from "@/components/addCardsDialog/CardForm";
import { Badge } from "@/components/ui/badge";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";
import type { CardListItem } from "@/types";

interface CardDetailsBodyProps {
  card: CardListItem;
  formId: string;
  isEditing: boolean;
  onSubmit: (flashcard: FlashcardSchema) => void;
}

const CardDetailsBody = ({
  card,
  formId,
  isEditing,
  onSubmit,
}: CardDetailsBodyProps) => {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3 md:p-6">
      {isEditing ? (
        <CardForm
          key={card.id}
          formId={formId}
          defaultValues={{
            word: card.word,
            pronunciation: card.pronunciation,
            meaning: card.meaning,
            wordType: card.wordType,
            pitchAccent: card.pitchAccent,
            example: card.example,
            cloze: card.cloze,
          }}
          onSubmit={onSubmit}
        />
      ) : (
        <div className="grid gap-3">
          <div className="flex flex-col gap-3 rounded-xl border border-primary/15 bg-card p-3 shadow-sm md:flex-row md:items-center md:justify-between md:gap-4 md:px-5 md:py-4">
            <div>
              <p className="text-3xl font-bold tracking-tight md:text-4xl">
                {card.word}
              </p>
              <p className="mt-1 text-base font-medium text-muted-foreground">
                {card.pronunciation}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:max-w-52 md:justify-end">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {card.wordType}
              </Badge>
              <Badge variant="outline">Pitch Accent: {card.pitchAccent}</Badge>
            </div>
          </div>

          {[
            ["Meaning", card.meaning],
            ["Example Sentence", card.example],
            ["Cloze", card.cloze],
          ].map(([label, value]) => (
            <div
              key={label}
              className="grid gap-1 rounded-xl border border-primary/15 bg-card px-4 py-3 shadow-sm md:grid-cols-[9rem_1fr] md:gap-3 md:px-5"
            >
              <p className="font-semibold">{label}</p>
              <p className="font-medium">{value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CardDetailsBody;
