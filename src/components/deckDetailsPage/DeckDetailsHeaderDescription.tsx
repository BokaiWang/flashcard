import { Badge } from "@/components/ui/badge";
import type { DeckType } from "@/types";
import { format } from "date-fns";
import { CalendarDays, Layers3 } from "lucide-react";

interface DeckDetailsHeaderDescriptionProps {
  deck: DeckType;
}

const DeckDetailsHeaderDescription = ({
  deck,
}: DeckDetailsHeaderDescriptionProps) => (
  <div className="grid gap-3">
    <p className="text-sm text-foreground/75 sm:text-base">
      Practice, review, and track your progress through this deck.
    </p>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      <span className="inline-flex items-center gap-2">
        <Layers3 className="size-4 text-primary" />
        {(
          deck.flashcards?.length ??
          deck.flashcardCount ??
          0
        ).toLocaleString()} cards
      </span>
      {deck.updatedAt && (
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="size-4 text-primary" />
          Updated {format(new Date(deck.updatedAt), "MMM d, yyyy")}
        </span>
      )}
      <Badge className="bg-primary/10 text-primary">
        {deck.ownerId ? "My Deck" : "System Deck"}
      </Badge>
    </div>
  </div>
);

export default DeckDetailsHeaderDescription;
