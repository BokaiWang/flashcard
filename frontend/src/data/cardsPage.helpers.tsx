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
import { type features } from "./cardsPage.contants";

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
  allSelected: boolean;
  partiallySelected: boolean;
  onToggleCard: (cardId: string) => void;
  onToggleAll: () => void;
  onCardClick: (card: CardListItem) => void;
};

export const createCardColumns = ({
  allSelected,
  onCardClick,
  onToggleAll,
  onToggleCard,
  partiallySelected,
  selectedIds,
}: CardColumnOptions): ColumnDef<typeof features, CardListItem>[] => [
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
