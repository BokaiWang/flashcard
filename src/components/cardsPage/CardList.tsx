import {
  cardsPageItems,
  type CardLearningState,
  type CardListItem,
} from "@/data/cardsPage.constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import {
  ArrowUpDown,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Layers3,
  Minus,
  Plus,
  Search,
  Trash2,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

const CARDS_PER_PAGE = 5;

type SourceFilter = "all" | "mine" | "system";
type SortOption = "updated-desc" | "updated-asc" | "word-asc";

interface CardCheckboxProps {
  checked: boolean;
  label: string;
  indeterminate?: boolean;
  onChange: () => void;
}

const CardCheckbox = ({
  checked,
  label,
  indeterminate = false,
  onChange,
}: CardCheckboxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className="relative flex size-5 shrink-0 cursor-pointer items-center justify-center">
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={label}
        className={`peer size-5 appearance-none rounded border-2 transition-colors checked:border-primary checked:bg-primary ${indeterminate ? "border-primary bg-primary" : "border-input bg-background"}`}
      />
      {indeterminate ? (
        <Minus className="pointer-events-none absolute size-3.5 text-primary-foreground" />
      ) : (
        <Check className="pointer-events-none absolute size-3.5 text-primary-foreground opacity-0 peer-checked:opacity-100" />
      )}
    </label>
  );
};

const LearningStateBadge = ({ state }: { state: CardLearningState }) => {
  const styles = {
    Mastered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    Familiar: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
    New: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  }[state];
  const Icon = state === "New" ? Circle : CheckCircle2;

  return (
    <Badge className={`gap-1 border-0 ${styles}`}>
      <Icon className="size-3.5" />
      {state}
    </Badge>
  );
};

const SourceBadge = ({ source }: Pick<CardListItem, "source">) => (
  <Badge
    variant="secondary"
    className={
      source === "My Card"
        ? "gap-1 bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200"
        : "gap-1 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
    }
  >
    {source === "My Card" ? (
      <UserRound className="size-3.5" />
    ) : (
      <Layers3 className="size-3.5" />
    )}
    {source}
  </Badge>
);

const CardList = () => {
  const [cards, setCards] = useState(cardsPageItems);
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [wordType, setWordType] = useState("all");
  const [learningState, setLearningState] = useState("all");
  const [sort, setSort] = useState<SortOption>("updated-desc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newCard, setNewCard] = useState({
    word: "",
    pronunciation: "",
    meaning: "",
    wordType: "名詞",
  });

  const wordTypes = useMemo(
    () => Array.from(new Set(cards.map((card) => card.wordType))).sort(),
    [cards],
  );

  const filteredCards = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase();
    const result = cards.filter((card) => {
      const matchesSearch =
        !keyword ||
        [card.word, card.pronunciation, card.meaning, card.example].some(
          (value) => value.toLocaleLowerCase().includes(keyword),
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

    return result.sort((a, b) => {
      if (sort === "word-asc") return a.word.localeCompare(b.word, "ja");
      const comparison = a.updatedAt.localeCompare(b.updatedAt);
      return sort === "updated-asc" ? comparison : -comparison;
    });
  }, [cards, learningState, search, sort, sourceFilter, wordType]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCards.length / CARDS_PER_PAGE),
  );
  const activePage = Math.min(currentPage, totalPages);
  const visibleCards = useMemo(() => {
    const start = (activePage - 1) * CARDS_PER_PAGE;
    return filteredCards.slice(start, start + CARDS_PER_PAGE);
  }, [activePage, filteredCards]);
  const paginationItems = useMemo<
    (number | "ellipsis-start" | "ellipsis-end")[]
  >(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }
    if (activePage <= 3) return [1, 2, 3, "ellipsis-end", totalPages];
    if (activePage >= totalPages - 2) {
      return [1, "ellipsis-start", totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "ellipsis-start", activePage, "ellipsis-end", totalPages];
  }, [activePage, totalPages]);

  const allVisibleSelected =
    visibleCards.length > 0 &&
    visibleCards.every((card) => selectedIds.has(card.id));
  const someVisibleSelected = visibleCards.some((card) =>
    selectedIds.has(card.id),
  );

  const resetToFirstPage = () => setCurrentPage(1);

  const toggleCard = (cardId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const toggleAllVisible = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      visibleCards.forEach((card) => {
        if (allVisibleSelected) next.delete(card.id);
        else next.add(card.id);
      });
      return next;
    });
  };

  const deleteSelected = () => {
    setCards((current) =>
      current.filter((card) => !selectedIds.has(card.id)),
    );
    setSelectedIds(new Set());
  };

  const submitNewCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newCard.word.trim() || !newCard.meaning.trim()) return;

    setCards((current) => [
      {
        id: `local-${Date.now()}`,
        word: newCard.word.trim(),
        pronunciation: newCard.pronunciation.trim(),
        meaning: newCard.meaning.trim(),
        example: "",
        wordType: newCard.wordType,
        learningState: "New",
        source: "My Card",
        updatedAt: "2026-11-18",
      },
      ...current,
    ]);
    setNewCard({ word: "", pronunciation: "", meaning: "", wordType: "名詞" });
    setSourceFilter("all");
    setSort("updated-desc");
    setCurrentPage(1);
    setIsAddOpen(false);
  };

  const rangeStart =
    filteredCards.length === 0 ? 0 : (activePage - 1) * CARDS_PER_PAGE + 1;
  const rangeEnd = Math.min(
    activePage * CARDS_PER_PAGE,
    filteredCards.length,
  );

  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-lg">
          <Search className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              resetToFirstPage();
            }}
            placeholder="Search cards by word, meaning, or example..."
            aria-label="Search cards"
            className="h-12 rounded-xl border-primary/20 bg-card pl-10 text-base"
          />
        </div>
        <Button
          size="lg"
          className="h-12 rounded-xl px-5"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus className="size-5" />
          Add Card
        </Button>
      </div>

      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-primary/5 p-3 sm:px-4">
          <div className="mr-auto flex items-center gap-3 font-semibold">
            <CardCheckbox
              checked={allVisibleSelected}
              indeterminate={someVisibleSelected && !allVisibleSelected}
              onChange={toggleAllVisible}
              label="Select all visible cards"
            />
            <span>
              {selectedIds.size} {selectedIds.size === 1 ? "card" : "cards"} selected
            </span>
          </div>
          <Button
            variant="destructive"
            className="min-w-28 border border-destructive/30"
            onClick={deleteSelected}
          >
            <Trash2 /> Delete
          </Button>
        </div>
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="grid grid-cols-3 rounded-xl border bg-card p-1 sm:flex sm:w-fit"
          aria-label="Filter cards by source"
        >
          {(
            [
              ["all", "All Cards"],
              ["mine", "My Cards"],
              ["system", "System Cards"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={sourceFilter === value}
              onClick={() => {
                setSourceFilter(value);
                resetToFirstPage();
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                sourceFilter === value
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Select
            value={wordType}
            onValueChange={(value) => {
              if (value) setWordType(value);
              resetToFirstPage();
            }}
          >
            <SelectTrigger className="h-10 w-full rounded-xl bg-card sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Word Types</SelectItem>
              {wordTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={learningState}
            onValueChange={(value) => {
              if (value) setLearningState(value);
              resetToFirstPage();
            }}
          >
            <SelectTrigger className="h-10 w-full rounded-xl bg-card sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Learning States</SelectItem>
              <SelectItem value="New">New</SelectItem>
              <SelectItem value="Familiar">Familiar</SelectItem>
              <SelectItem value="Mastered">Mastered</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={sort}
            onValueChange={(value) => {
              if (value) setSort(value as SortOption);
              resetToFirstPage();
            }}
          >
            <SelectTrigger className="col-span-2 h-10 w-full rounded-xl bg-card sm:w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="updated-desc">Newest updated</SelectItem>
              <SelectItem value="updated-asc">Oldest updated</SelectItem>
              <SelectItem value="word-asc">Word A–Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="font-medium tabular-nums">
          {rangeStart}–{rangeEnd} of {filteredCards.length} cards
        </p>
        <ArrowUpDown className="size-4 text-muted-foreground md:hidden" />
      </div>

      {filteredCards.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
          No cards match your filters.
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="w-14 pl-4">
                    <CardCheckbox
                      checked={allVisibleSelected}
                      indeterminate={someVisibleSelected && !allVisibleSelected}
                      onChange={toggleAllVisible}
                      label="Select all visible cards"
                    />
                  </TableHead>
                  <TableHead>Word</TableHead>
                  <TableHead>Meaning</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Learning State</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Last Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleCards.map((card) => {
                  const selected = selectedIds.has(card.id);
                  return (
                    <TableRow
                      key={card.id}
                      data-state={selected ? "selected" : undefined}
                      className="h-16 data-[state=selected]:bg-primary/5"
                    >
                      <TableCell className="pl-4">
                        <CardCheckbox
                          checked={selected}
                          onChange={() => toggleCard(card.id)}
                          label={`Select ${card.word}`}
                        />
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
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
                      <TableCell>
                        <SourceBadge source={card.source} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {format(
                          new Date(`${card.updatedAt}T12:00:00`),
                          "MMM d, yyyy",
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <div className="divide-y overflow-hidden rounded-xl border bg-card md:hidden">
            {visibleCards.map((card) => {
              const selected = selectedIds.has(card.id);
              return (
                <div
                  key={card.id}
                  className={`grid grid-cols-[auto_1fr_auto] items-start gap-3 p-3 ${selected ? "bg-primary/5" : ""}`}
                >
                  <div className="pt-2">
                    <CardCheckbox
                      checked={selected}
                      onChange={() => toggleCard(card.id)}
                      label={`Select ${card.word}`}
                    />
                  </div>
                  <button type="button" className="min-w-0 text-left">
                    <span className="flex items-center gap-1 font-semibold text-primary">
                      {card.word}
                      <ChevronRight className="size-4" />
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {card.pronunciation}
                    </span>
                    <span className="mt-1 block text-sm">{card.meaning}</span>
                  </button>
                  <div className="flex flex-col items-end gap-2">
                    <SourceBadge source={card.source} />
                    <LearningStateBadge state={card.learningState} />
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Card pagination"
              className="flex flex-col items-center justify-between gap-3 sm:flex-row"
            >
              <p className="text-sm text-muted-foreground">
                Showing {rangeStart}–{rangeEnd} of {filteredCards.length} cards
              </p>
              <Pagination className="mx-0 w-auto">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      aria-disabled={activePage === 1}
                      tabIndex={activePage === 1 ? -1 : undefined}
                      className={
                        activePage === 1
                          ? "pointer-events-none opacity-50"
                          : undefined
                      }
                      onClick={(event) => {
                        event.preventDefault();
                        if (activePage > 1) setCurrentPage(activePage - 1);
                      }}
                    />
                  </PaginationItem>
                  {paginationItems.map((item) =>
                    typeof item === "number" ? (
                      <PaginationItem key={item}>
                        <PaginationLink
                          href="#"
                          isActive={item === activePage}
                          onClick={(event) => {
                            event.preventDefault();
                            setCurrentPage(item);
                          }}
                        >
                          {item}
                        </PaginationLink>
                      </PaginationItem>
                    ) : (
                      <PaginationItem key={item}>
                        <PaginationEllipsis />
                      </PaginationItem>
                    ),
                  )}
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      aria-disabled={activePage === totalPages}
                      tabIndex={activePage === totalPages ? -1 : undefined}
                      className={
                        activePage === totalPages
                          ? "pointer-events-none opacity-50"
                          : undefined
                      }
                      onClick={(event) => {
                        event.preventDefault();
                        if (activePage < totalPages) {
                          setCurrentPage(activePage + 1);
                        }
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </nav>
          )}
        </>
      )}

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <form onSubmit={submitNewCard} className="grid gap-5">
            <DialogHeader>
              <DialogTitle>Add a card</DialogTitle>
              <DialogDescription>
                Add a personal flashcard. It will stay in this page until the
                backend is connected.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 font-medium">
                Word
                <Input
                  value={newCard.word}
                  onChange={(event) =>
                    setNewCard((current) => ({
                      ...current,
                      word: event.target.value,
                    }))
                  }
                  placeholder="食べる"
                  autoFocus
                />
              </label>
              <label className="grid gap-2 font-medium">
                Pronunciation
                <Input
                  value={newCard.pronunciation}
                  onChange={(event) =>
                    setNewCard((current) => ({
                      ...current,
                      pronunciation: event.target.value,
                    }))
                  }
                  placeholder="たべる"
                />
              </label>
              <label className="grid gap-2 font-medium sm:col-span-2">
                Meaning
                <Input
                  value={newCard.meaning}
                  onChange={(event) =>
                    setNewCard((current) => ({
                      ...current,
                      meaning: event.target.value,
                    }))
                  }
                  placeholder="to eat"
                />
              </label>
              <label className="grid gap-2 font-medium sm:col-span-2">
                Word type
                <Select
                  value={newCard.wordType}
                  onValueChange={(value) => {
                    if (value) {
                      setNewCard((current) => ({
                        ...current,
                        wordType: value,
                      }));
                    }
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="名詞">名詞</SelectItem>
                    <SelectItem value="動詞（五段）">動詞（五段）</SelectItem>
                    <SelectItem value="動詞（一段）">動詞（一段）</SelectItem>
                    <SelectItem value="形容詞（い）">形容詞（い）</SelectItem>
                    <SelectItem value="形容詞（な）">形容詞（な）</SelectItem>
                    <SelectItem value="副詞">副詞</SelectItem>
                  </SelectContent>
                </Select>
              </label>
            </div>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="ghost" />}>
                Cancel
              </DialogClose>
              <Button
                type="submit"
                disabled={!newCard.word.trim() || !newCard.meaning.trim()}
              >
                Add Card
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CardList;
