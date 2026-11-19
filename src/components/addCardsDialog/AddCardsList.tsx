import type { CardListItem } from "@/types";
import AddCardsTableDesktop from "./AddCardsTableDesktop";
import AddCardsTableMobile from "./AddCardsTableMobile";

interface AddCardsListProps {
  cards: CardListItem[];
  selectedIds: ReadonlySet<string>;
  allSelected: boolean;
  partiallySelected: boolean;
  onToggleCard: (cardId: string) => void;
  onToggleAll: () => void;
}

const AddCardsList = ({
  cards,
  selectedIds,
  allSelected,
  partiallySelected,
  onToggleCard,
  onToggleAll,
}: AddCardsListProps) => (
  <>
    <AddCardsTableDesktop
      cards={cards}
      selectedIds={selectedIds}
      allSelected={allSelected}
      partiallySelected={partiallySelected}
      onToggleCard={onToggleCard}
      onToggleAll={onToggleAll}
    />
    <AddCardsTableMobile
      cards={cards}
      selectedIds={selectedIds}
      onToggleCard={onToggleCard}
    />
  </>
);

export default AddCardsList;
