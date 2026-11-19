import LearningStateBadge from "@/components/cardsPage/LearningStateBadge";
import SourceBadge from "@/components/cardsPage/SourceBadge";
import ListCheckbox from "@/components/common/ListCheckbox";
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
import { ChevronRight } from "lucide-react";

interface DeckCardTablesProps {
  cards: CardListItem[];
  selectedIds: ReadonlySet<string>;
  allSelected: boolean;
  partiallySelected: boolean;
  onToggleCard: (cardId: string) => void;
  onToggleAll: () => void;
}

const DeckCardTables = ({
  cards,
  selectedIds,
  allSelected,
  partiallySelected,
  onToggleCard,
  onToggleAll,
}: DeckCardTablesProps) => (
  <>
    <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-sm md:block">
      <Table>
        <TableHeader>
          <TableRow className="bg-primary/5 hover:bg-primary/5">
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
            <TableHead>Source</TableHead>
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
                  <button type="button" className="group text-left">
                    <span className="flex items-center gap-1 font-semibold text-primary group-hover:underline">
                      {card.word}
                      <ChevronRight className="size-4" />
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {card.pronunciation}
                    </span>
                  </button>
                </TableCell>
                <TableCell className="max-w-72 whitespace-normal">
                  <span className="line-clamp-2">{card.meaning}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className="bg-violet-100/80 text-violet-800 dark:bg-violet-950 dark:text-violet-200"
                  >
                    {card.wordType}
                  </Badge>
                </TableCell>
                <TableCell>
                  <LearningStateBadge state={card.learningState} />
                </TableCell>
                <TableCell>
                  <SourceBadge source={card.source} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>

    <div className="divide-y overflow-hidden rounded-2xl border bg-card shadow-sm md:hidden">
      {cards.map((card) => {
        const selected = selectedIds.has(card.id);
        return (
          <article
            key={card.id}
            className={`grid grid-cols-[auto_1fr] gap-3 p-4 ${selected ? "bg-primary/5" : ""}`}
          >
            <div className="pt-1">
              <ListCheckbox
                checked={selected}
                onChange={() => onToggleCard(card.id)}
                label={`Select ${card.word}`}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <button type="button" className="min-w-0 text-left">
                  <span className="flex items-center gap-1 font-bold text-primary">
                    {card.word}
                    <ChevronRight className="size-4" />
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {card.pronunciation}
                  </span>
                </button>
                <LearningStateBadge state={card.learningState} />
              </div>
              <div className="mt-2 flex items-end justify-between gap-3">
                <p className="min-w-0 text-sm">{card.meaning}</p>
                <SourceBadge source={card.source} />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </>
);

export default DeckCardTables;
