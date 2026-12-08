import DataTable from "@/components/common/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import ListBulkActionBar from "@/components/common/ListBulkActionBar";
import LoadingDialog from "@/components/common/LoadingDialog";
import { useTable } from "@tanstack/react-table";
import { useCallback, useMemo, useState } from "react";
import CardListFilters from "./CardListFilters";
import type { SortOption } from "./CardFilterSelects";
import type { SourceFilter } from "./CardSourceFilter";
import CardListToolbar from "./CardListToolbar";
import CreateCardDialog from "./CreateCardDialog";
import { features } from "@/data/cardsPage.contants";
import {
  createCardColumns,
  filterAndSortCards,
  isDifficultCard,
  toCardListItem,
} from "@/data/cardsPage.helpers";
import type { CardListItem, FlashcardType } from "@/types";
import CardDetails from "./CardDetails";
import CardListMobileRow from "./CardListMobileRow";
import useCardBulkActions from "@/hooks/useCardBulkActions";
import useTablePagination from "@/hooks/useTablePagination";

const CARDS_PER_PAGE = 10;

type CardListProps = {
  flashcards: FlashcardType[];
  deckId?: string;
  isError?: boolean;
  isPending?: boolean;
  difficultOnly?: boolean;
};

const CardList = ({
  flashcards,
  deckId,
  isError,
  isPending,
  difficultOnly = false,
}: CardListProps) => {
  const isDeck = deckId !== undefined;
  const cardListItems = useMemo(() => {
    const cards = flashcards.map(toCardListItem);
    return difficultOnly ? cards.filter(isDifficultCard) : cards;
  }, [difficultOnly, flashcards]);

  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [wordType, setWordType] = useState("all");
  const [learningState, setLearningState] = useState("all");
  const [sort, setSort] = useState<SortOption>("updated-desc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [detailCard, setDetailCard] = useState<CardListItem | null>(null);

  const wordTypes = useMemo(
    () =>
      Array.from(new Set(cardListItems.map((card) => card.wordType))).sort(),
    [cardListItems],
  );

  const filteredCards = useMemo(
    () =>
      filterAndSortCards(cardListItems, {
        difficultOnly,
        isDeck,
        learningState,
        search,
        sort,
        sourceFilter,
        wordType,
      }),
    [
      cardListItems,
      difficultOnly,
      isDeck,
      learningState,
      search,
      sort,
      sourceFilter,
      wordType,
    ],
  );

  const toggleCard = useCallback((cardId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  }, []);

  const toggleAllVisible = useCallback((cardIds: readonly string[]) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      const allSelected = cardIds.every((id) => current.has(id));
      cardIds.forEach((id) => {
        if (allSelected) next.delete(id);
        else next.add(id);
      });
      return next;
    });
  }, []);

  const {
    bulkActions,
    isPending: isBulkActionPending,
    isCloningCards,
  } = useCardBulkActions(deckId, selectedIds, () => setSelectedIds(new Set()));

  const columns = useMemo(
    () =>
      createCardColumns({
        onCardClick: setDetailCard,
        onToggleAll: toggleAllVisible,
        onToggleCard: toggleCard,
        selectedIds,
      }),
    [toggleAllVisible, toggleCard, selectedIds],
  );
  const table = useTable({
    features,
    columns,
    data: filteredCards,
    getRowId: (card) => card.id,
    autoResetPageIndex: false,
    initialState: { pagination: { pageIndex: 0, pageSize: CARDS_PER_PAGE } },
  });
  const { visibleRows, pagination, resetToFirstPage } = useTablePagination(
    table,
    "cards",
  );
  const resetAfterCreate = () => {
    setSourceFilter("all");
    setSort("updated-desc");
    resetToFirstPage();
  };

  return (
    <div className="grid gap-4">
      <LoadingDialog
        open={isBulkActionPending}
        message={isCloningCards ? "Cloning cards…" : undefined}
      />
      <CardListToolbar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          resetToFirstPage();
        }}
        inDeck={isDeck}
        onAddCard={
          isDeck || difficultOnly ? undefined : () => setIsAddOpen(true)
        }
      />

      <ListBulkActionBar
        selectedCount={selectedIds.size}
        itemLabel="card"
        bulkActions={bulkActions}
      />

      <CardListFilters
        source={sourceFilter}
        wordType={wordType}
        learningState={learningState}
        sort={sort}
        wordTypes={wordTypes}
        onSourceChange={(value) => {
          setSourceFilter(value);
          resetToFirstPage();
        }}
        onWordTypeChange={(value) => {
          setWordType(value);
          resetToFirstPage();
        }}
        onLearningStateChange={(value) => {
          setLearningState(value);
          resetToFirstPage();
        }}
        onSortChange={
          difficultOnly
            ? undefined
            : (value) => {
                setSort(value);
                resetToFirstPage();
              }
        }
      />

      {isPending ? (
        <div className="grid gap-2">
          {Array.from({ length: CARDS_PER_PAGE }, (_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
          Flashcards could not be loaded.
        </div>
      ) : filteredCards.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
          {difficultOnly && cardListItems.length === 0
            ? "No difficult words yet. Missed words will appear here after a test."
            : isDeck && cardListItems.length === 0
              ? "This deck does not contain any cards yet."
              : isDeck
                ? "No cards match your search and filters."
                : "No cards match your filters."}
        </div>
      ) : (
        <DataTable
          desktop={{
            table,
            isRowSelected: (row) => selectedIds.has(row.id),
          }}
          mobile={{
            rows: visibleRows.map((row) => row.original),
            getRowId: (card) => card.id,
            rowSelection: {
              isSelected: (card) => selectedIds.has(card.id),
              getLabel: (card) => `Select ${card.word}`,
              onToggle: (card) => toggleCard(card.id),
              checkboxClassName: "pt-2",
            },
            rowClassName: "items-start",
            renderRow: (card) => (
              <CardListMobileRow card={card} onCardClick={setDetailCard} />
            ),
          }}
          pagination={pagination}
        />
      )}
      {!isDeck && !difficultOnly && (
        <CreateCardDialog
          open={isAddOpen}
          onOpenChange={setIsAddOpen}
          onCreated={resetAfterCreate}
        />
      )}
      {detailCard && (
        <CardDetails
          card={detailCard}
          open
          onOpenChange={(nextOpen) => {
            if (!nextOpen) setDetailCard(null);
          }}
          readOnly={isDeck}
        />
      )}
    </div>
  );
};

export default CardList;
