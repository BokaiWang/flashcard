import type { CardListItem } from "@/types";
import { ChevronRight } from "lucide-react";
import ListCheckbox from "@/components/common/ListCheckbox";
import LearningStateBadge from "./LearningStateBadge";
import SourceBadge from "@/components/common/SourceBadge";

interface CardTableMobileProps {
  cards: CardListItem[];
  showMisses?: boolean;
  selectedIds: ReadonlySet<string>;
  onToggleCard: (cardId: string) => void;
  onCardClick: (card: CardListItem) => void;
}

const CardTableMobile = ({
  cards,
  showMisses,
  selectedIds,
  onToggleCard,
  onCardClick,
}: CardTableMobileProps) => (
  <div className="divide-y overflow-hidden rounded-xl border bg-card md:hidden">
    {cards.map((card) => {
      const selected = selectedIds.has(card.id);
      return (
        <div
          key={card.id}
          className={`grid grid-cols-[auto_1fr_auto] items-start gap-3 p-3 ${selected ? "bg-primary/5" : ""}`}
        >
          <div className="pt-2">
            <ListCheckbox
              checked={selected}
              onChange={() => onToggleCard(card.id)}
              label={`Select ${card.word}`}
            />
          </div>
          <button
            type="button"
            onClick={() => onCardClick(card)}
            className="min-w-0 text-left"
          >
            <span className="flex items-center gap-1 font-semibold text-primary">
              {card.word}
              <ChevronRight className="size-4" />
            </span>
            <span className="block text-xs text-muted-foreground">
              {card.pronunciation}
            </span>
            <span className="mt-1 block text-sm">{card.meaning}</span>
          </button>
          <div className="flex flex-col items-end gap-2">
            <SourceBadge source={card.source} />
            <LearningStateBadge state={card.learningState} />
            {showMisses && (
              <span className="text-xs text-muted-foreground">
                {card.incorrectCount} {card.incorrectCount === 1 ? "miss" : "misses"}
              </span>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

export default CardTableMobile;
