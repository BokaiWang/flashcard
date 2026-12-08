import SourceBadge from "@/components/common/SourceBadge";
import type { CardListItem } from "@/types";
import { ChevronRight } from "lucide-react";
import LearningStateBadge from "./LearningStateBadge";

type CardListMobileRowProps = {
  card: CardListItem;
  onCardClick: (card: CardListItem) => void;
};

const CardListMobileRow = ({ card, onCardClick }: CardListMobileRowProps) => (
  <>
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
      <span className="text-xs text-muted-foreground">
        {card.incorrectCount}{" "}
        {card.incorrectCount === 1 ? "miss" : "misses"}
      </span>
    </div>
  </>
);

export default CardListMobileRow;
