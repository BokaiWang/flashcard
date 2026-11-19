import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

interface CardListToolbarProps {
  search: string;
  onSearchChange: (search: string) => void;
  onAddCard: () => void;
}

const CardListToolbar = ({
  search,
  onSearchChange,
  onAddCard,
}: CardListToolbarProps) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="relative w-full sm:max-w-lg">
      <Search className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search cards by word, meaning, or example..."
        aria-label="Search cards"
        className="h-12 rounded-xl border-primary/20 bg-card pl-10 text-base"
      />
    </div>
    <Button
      size="lg"
      className="h-12 rounded-xl px-5"
      onClick={onAddCard}
    >
      <Plus className="size-5" />
      Add Card
    </Button>
  </div>
);

export default CardListToolbar;
