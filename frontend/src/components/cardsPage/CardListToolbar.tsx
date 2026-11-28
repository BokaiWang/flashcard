import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

interface CardListToolbarProps {
  search: string;
  onSearchChange: (search: string) => void;
  onAddCard?: () => void;
  inDeck: boolean;
}

const CardListToolbar = ({
  search,
  onSearchChange,
  onAddCard,
  inDeck,
}: CardListToolbarProps) => (
  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
    <div className="relative w-full md:max-w-lg">
      <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={
          inDeck
            ? "Search cards in this deck..."
            : "Search cards by word, meaning, or example..."
        }
        aria-label={inDeck ? "Search cards in this deck" : "Search cards"}
        className="h-10 rounded-xl border-primary/20 bg-card pl-10"
      />
    </div>
    {onAddCard && (
      <Button size="lg" className="h-10 rounded-xl px-5" onClick={onAddCard}>
        <Plus className="size-4" />
        Add Card
      </Button>
    )}
  </div>
);

export default CardListToolbar;
