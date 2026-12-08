import DataTable from "@/components/common/DataTable";
import SourceBadge from "@/components/common/SourceBadge";
import { addCardsTableFeatures } from "@/data/cardsPage.contants";
import {
  createAddCardsColumns,
  type AddCardsColumnOptions,
} from "@/data/cardsPage.helpers";
import type { CardListItem } from "@/types";
import { useTable } from "@tanstack/react-table";
import { useMemo } from "react";

interface AddCardsListProps extends AddCardsColumnOptions {
  cards: CardListItem[];
}

const AddCardsList = ({
  cards,
  selectedIds,
  allSelected,
  partiallySelected,
  onToggleCard,
  onToggleAll,
}: AddCardsListProps) => {
  const columns = useMemo(
    () =>
      createAddCardsColumns({
        allSelected,
        partiallySelected,
        onToggleAll,
        onToggleCard,
        selectedIds,
      }),
    [allSelected, partiallySelected, onToggleAll, onToggleCard, selectedIds],
  );
  const table = useTable({
    features: addCardsTableFeatures,
    columns,
    data: cards,
    getRowId: (card) => card.id,
  });

  return (
    <DataTable
      desktop={{
        table,
        isRowSelected: (row) => selectedIds.has(row.id),
        className:
          "[&_thead_th:first-child]:w-14 [&_thead_tr]:bg-primary/5 [&_tbody_tr]:h-14",
      }}
      mobile={{
        rows: cards,
        getRowId: (card) => card.id,
        rowSelection: {
          isSelected: (card) => selectedIds.has(card.id),
          getLabel: (card) => `Select ${card.word}`,
          onToggle: (card) => onToggleCard(card.id),
        },
        renderRow: (card) => (
          <>
            <div className="min-w-0">
              <p className="font-bold text-primary">{card.word}</p>
              <p className="text-xs text-muted-foreground">{card.pronunciation}</p>
              <p className="mt-1 text-sm">{card.meaning}</p>
            </div>
            <SourceBadge source={card.source} />
          </>
        ),
      }}
    />
  );
};

export default AddCardsList;
