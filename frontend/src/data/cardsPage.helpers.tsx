import type { SortOption } from "@/components/cardsPage/CardFilterSelects";
import type { SourceFilter } from "@/components/cardsPage/CardSourceFilter";
import LearningStateBadge from "@/components/cardsPage/LearningStateBadge";
import ListCheckbox from "@/components/common/ListCheckbox";
import SourceBadge from "@/components/common/SourceBadge";
import { Badge } from "@/components/ui/badge";
import {
  LearningState,
  type BulkAction,
  type CardListItem,
  type FlashcardType,
} from "@/types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { isUndefined } from "lodash";
import { ChevronRight, Copy, Trash2 } from "lucide-react";
import type { addCardsTableFeatures, features } from "./cardsPage.contants";

const getLearningState = (flashcard: FlashcardType): LearningState => {
  const state = flashcard.flashcardProgress?.learningState;

  return isUndefined(state) ? LearningState.NEW : state;
};

export const toCardListItem = (flashcard: FlashcardType): CardListItem => ({
  id: flashcard.id,
  word: flashcard.word,
  pronunciation: flashcard.pronunciation,
  meaning: flashcard.meaning,
  example: flashcard.example ?? "",
  cloze: flashcard.cloze,
  wordType: flashcard.wordType,
  pitchAccent: flashcard.pitchAccent,
  learningState: getLearningState(flashcard),
  source: flashcard.ownerId ? "My Card" : "System",
  updatedAt:
    flashcard.updatedAt ?? flashcard.createdAt ?? new Date(0).toISOString(),
  incorrectCount: flashcard.flashcardProgress?.incorrectCount ?? 0,
  lastReviewedAt: flashcard.flashcardProgress?.lastReviewedAt,
});

export const isDifficultCard = (card: CardListItem) =>
  card.incorrectCount > 0 && card.learningState !== LearningState.MASTERED;

export const compareDifficultCards = (a: CardListItem, b: CardListItem) =>
  b.incorrectCount - a.incorrectCount ||
  (b.lastReviewedAt ?? "").localeCompare(a.lastReviewedAt ?? "") ||
  a.id.localeCompare(b.id);

type CardFilters = {
  difficultOnly: boolean;
  isDeck: boolean;
  learningState: string;
  search: string;
  sort: SortOption;
  sourceFilter: SourceFilter;
  wordType: string;
};

export const filterAndSortCards = (
  cardListItems: readonly CardListItem[],
  {
    difficultOnly,
    isDeck,
    learningState,
    search,
    sort,
    sourceFilter,
    wordType,
  }: CardFilters,
): CardListItem[] => {
  const keyword = search.trim().toLocaleLowerCase();
  const result = cardListItems.filter((card) => {
    const searchableFields = [card.word, card.pronunciation, card.meaning];
    if (!isDeck) searchableFields.push(card.example);
    const matchesSearch =
      !keyword ||
      searchableFields.some((value) =>
        value.toLocaleLowerCase().includes(keyword),
      );
    const matchesSource =
      sourceFilter === "all" ||
      (sourceFilter === "mine" && card.source === "My Card") ||
      (sourceFilter === "system" && card.source === "System");
    const matchesType = wordType === "all" || card.wordType === wordType;
    const matchesState =
      learningState === "all" || card.learningState === learningState;
    return matchesSearch && matchesSource && matchesType && matchesState;
  });

  if (difficultOnly) return result.sort(compareDifficultCards);

  return result.sort((a, b) => {
    if (sort === "word-asc") return a.word.localeCompare(b.word, "ja");
    const comparison = a.updatedAt.localeCompare(b.updatedAt);
    return sort === "updated-asc" ? comparison : -comparison;
  });
};

export const getCardListBulkActions = (
  params: Record<string, () => void>,
): BulkAction[] => {
  const actions: Omit<BulkAction, "onClick">[] = [
    {
      key: "cloneCards",
      label: "Clone cards",
      icon: Copy,
    },
    {
      key: "deleteCards",
      label: "Delete cards",
      variant: "destructive",
      icon: Trash2,
    },
  ];

  return actions.map((action) => ({ ...action, onClick: params[action.key] }));
};

type CardColumnOptions = {
  selectedIds: ReadonlySet<string>;
  onToggleCard: (cardId: string) => void;
  onToggleAll: (cardIds: readonly string[]) => void;
  onCardClick: (card: CardListItem) => void;
};

export const createCardColumns = ({
  onCardClick,
  onToggleAll,
  onToggleCard,
  selectedIds,
}: CardColumnOptions): ColumnDef<typeof features, CardListItem>[] => [
  {
    id: "select",
    header: ({ table }) => {
      const pageRows = table.getRowModel().rows;
      const allSelected =
        pageRows.length > 0 && pageRows.every((row) => selectedIds.has(row.id));

      return (
        <ListCheckbox
          checked={allSelected}
          indeterminate={
            !allSelected && pageRows.some((row) => selectedIds.has(row.id))
          }
          onChange={() => onToggleAll(pageRows.map((row) => row.id))}
          label="Select all visible cards"
        />
      );
    },
    cell: ({ row }) => (
      <ListCheckbox
        checked={selectedIds.has(row.id)}
        onChange={() => onToggleCard(row.id)}
        label={`Select ${row.original.word}`}
      />
    ),
  },
  {
    accessorKey: "word",
    header: "Word",
    cell: ({ row: { original: card } }) => (
      <button
        type="button"
        onClick={() => onCardClick(card)}
        className="group text-left focus-visible:outline-none"
      >
        <span className="flex items-center gap-1 font-semibold text-primary group-hover:underline">
          {card.word}
          <ChevronRight className="size-4" />
        </span>
        <span className="block text-xs text-muted-foreground">
          {card.pronunciation}
        </span>
      </button>
    ),
  },
  {
    accessorKey: "meaning",
    header: "Meaning",
    cell: ({ row }) => (
      <span className="line-clamp-2">{row.original.meaning}</span>
    ),
  },
  {
    accessorKey: "wordType",
    header: "Type",
    cell: ({ row }) => (
      <Badge variant="secondary">{row.original.wordType}</Badge>
    ),
  },
  {
    accessorKey: "learningState",
    header: "Learning State",
    cell: ({ row }) => (
      <LearningStateBadge state={row.original.learningState} />
    ),
  },
  {
    accessorKey: "incorrectCount",
    header: "Misses",
  },
  {
    accessorKey: "source",
    header: "Source",
    cell: ({ row }) => <SourceBadge source={row.original.source} />,
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated",
    cell: ({ row }) => format(new Date(row.original.updatedAt), "MMM d, yyyy"),
  },
];

export type AddCardsColumnOptions = {
  selectedIds: ReadonlySet<string>;
  allSelected: boolean;
  partiallySelected: boolean;
  onToggleCard: (cardId: string) => void;
  onToggleAll: () => void;
};

export const createAddCardsColumns = ({
  allSelected,
  partiallySelected,
  onToggleAll,
  onToggleCard,
  selectedIds,
}: AddCardsColumnOptions): ColumnDef<typeof addCardsTableFeatures, CardListItem>[] => [
  {
    id: "select",
    header: () => (
      <ListCheckbox
        checked={allSelected}
        indeterminate={partiallySelected && !allSelected}
        onChange={onToggleAll}
        label="Select all visible cards"
      />
    ),
    cell: ({ row }) => (
      <ListCheckbox
        checked={selectedIds.has(row.id)}
        onChange={() => onToggleCard(row.id)}
        label={`Select ${row.original.word}`}
      />
    ),
  },
  {
    accessorKey: "word",
    header: "Word",
    cell: ({ row: { original: card } }) => (
      <>
        <span className="block font-bold text-primary">{card.word}</span>
        <span className="block text-xs text-muted-foreground">
          {card.pronunciation}
        </span>
      </>
    ),
  },
  {
    accessorKey: "meaning",
    header: "Meaning",
    cell: ({ row }) => (
      <div className="max-w-96 whitespace-normal">
        {row.original.meaning}
      </div>
    ),
  },
  {
    accessorKey: "source",
    header: "Source",
    cell: ({ row }) => <SourceBadge source={row.original.source} />,
  },
];
