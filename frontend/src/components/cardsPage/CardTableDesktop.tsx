import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CardListItem } from "@/types";
import { format } from "date-fns";
import { ChevronRight } from "lucide-react";
import ListCheckbox from "@/components/common/ListCheckbox";
import LearningStateBadge from "./LearningStateBadge";
import SourceBadge from "@/components/common/SourceBadge";

interface CardTableDesktopProps {
  cards: CardListItem[];
  showMisses?: boolean;
  selectedIds: ReadonlySet<string>;
  allSelected: boolean;
  partiallySelected: boolean;
  onToggleCard: (cardId: string) => void;
  onToggleAll: () => void;
  onCardClick: (card: CardListItem) => void;
}

const CardTableDesktop = ({
  cards,
  showMisses,
  selectedIds,
  allSelected,
  partiallySelected,
  onToggleCard,
  onToggleAll,
  onCardClick,
}: CardTableDesktopProps) => (
  <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/40 hover:bg-muted/40">
          <TableHead className="w-14 pl-4">
            <ListCheckbox
              checked={allSelected}
              indeterminate={partiallySelected && !allSelected}
              onChange={onToggleAll}
              label="Select all visible cards"
            />
          </TableHead>
          <TableHead>Word</TableHead>
          <TableHead>Meaning</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Learning State</TableHead>
          {showMisses && <TableHead>Misses</TableHead>}
          <TableHead>Source</TableHead>
          <TableHead>Last Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {cards.map((card) => {
          const selected = selectedIds.has(card.id);
          return (
            <TableRow
              key={card.id}
              data-state={selected ? "selected" : undefined}
              className="h-16 data-[state=selected]:bg-primary/5"
            >
              <TableCell className="pl-4">
                <ListCheckbox
                  checked={selected}
                  onChange={() => onToggleCard(card.id)}
                  label={`Select ${card.word}`}
                />
              </TableCell>
              <TableCell>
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
              </TableCell>
              <TableCell className="max-w-60">
                <span className="line-clamp-2">{card.meaning}</span>
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{card.wordType}</Badge>
              </TableCell>
              <TableCell>
                <LearningStateBadge state={card.learningState} />
              </TableCell>
              {showMisses && <TableCell>{card.incorrectCount}</TableCell>}
              <TableCell>
                <SourceBadge source={card.source} />
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {format(new Date(card.updatedAt), "MMM d, yyyy")}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  </div>
);

export default CardTableDesktop;
