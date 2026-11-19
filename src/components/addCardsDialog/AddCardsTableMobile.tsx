import SourceBadge from "@/components/cardsPage/SourceBadge";
import ListCheckbox from "@/components/common/ListCheckbox";
import type { CardListItem } from "@/types";

interface AddCardsTableMobileProps {
  cards: CardListItem[];
  selectedIds: ReadonlySet<string>;
  onToggleCard: (cardId: string) => void;
}

const AddCardsTableMobile = ({
  cards,
  selectedIds,
  onToggleCard,
}: AddCardsTableMobileProps) => (
  <div className="divide-y overflow-hidden rounded-xl border bg-card md:hidden">
    {cards.map((card) => {
      const selected = selectedIds.has(card.id);
      return (
        <article
          key={card.id}
          className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 p-3 ${selected ? "bg-primary/5" : ""}`}
        >
          <ListCheckbox
            checked={selected}
            onChange={() => onToggleCard(card.id)}
            label={`Select ${card.word}`}
          />
          <div className="min-w-0">
            <p className="font-bold text-primary">{card.word}</p>
            <p className="text-xs text-muted-foreground">
              {card.pronunciation}
            </p>
            <p className="mt-1 text-sm">{card.meaning}</p>
          </div>
          <SourceBadge source={card.source} />
        </article>
      );
    })}
  </div>
);

export default AddCardsTableMobile;
