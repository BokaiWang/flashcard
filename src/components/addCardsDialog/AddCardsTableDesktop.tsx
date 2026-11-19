import SourceBadge from "@/components/cardsPage/SourceBadge";
import ListCheckbox from "@/components/common/ListCheckbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CardListItem } from "@/types";

interface AddCardsTableDesktopProps {
  cards: CardListItem[];
  selectedIds: ReadonlySet<string>;
  allSelected: boolean;
  partiallySelected: boolean;
  onToggleCard: (cardId: string) => void;
  onToggleAll: () => void;
}

const AddCardsTableDesktop = ({
  cards,
  selectedIds,
  allSelected,
  partiallySelected,
  onToggleCard,
  onToggleAll,
}: AddCardsTableDesktopProps) => (
  <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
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
              className="h-14 data-[state=selected]:bg-primary/5"
            >
              <TableCell className="pl-4">
                <ListCheckbox
                  checked={selected}
                  onChange={() => onToggleCard(card.id)}
                  label={`Select ${card.word}`}
                />
              </TableCell>
              <TableCell>
                <span className="block font-bold text-primary">
                  {card.word}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {card.pronunciation}
                </span>
              </TableCell>
              <TableCell className="max-w-96 whitespace-normal">
                {card.meaning}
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
);

export default AddCardsTableDesktop;
