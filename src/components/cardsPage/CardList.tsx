import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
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
import { ChevronRight, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import CardCheckbox from "./CardCheckbox";
import CreateCardDialog from "./CreateCardDialog";
import LearningStateBadge from "./LearningStateBadge";
import SourceBadge from "./SourceBadge";
import useFlashcards from "@/hooks/useFlashcards";
import { toCardListItem } from "@/data/cardsPage.helpers";

const CARDS_PER_PAGE = 10;

type SourceFilter = "all" | "mine" | "system";
type SortOption = "updated-desc" | "updated-asc" | "word-asc";

const CardList = () => {
  const { data: flashcards = [], isError, isPending } = useFlashcards();
  const cardListItems = useMemo(
    () => flashcards.map(toCardListItem),
    [flashcards],
  );

  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [wordType, setWordType] = useState("all");
  const [learningState, setLearningState] = useState("all");
  const [sort, setSort] = useState<SortOption>("updated-desc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const wordTypes = useMemo(
    () =>
      Array.from(new Set(cardListItems.map((card) => card.wordType))).sort(),
    [cardListItems],
  );

  const filteredCards = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase();
    const result = cardListItems.filter((card) => {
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
  }, [cardListItems, learningState, search, sort, sourceFilter, wordType]);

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
    setSelectedIds(new Set());
  };

  const submitNewCard = () => {
    setSourceFilter("all");
    setSort("updated-desc");
    setCurrentPage(1);
  };

  const rangeStart =
    filteredCards.length === 0 ? 0 : (activePage - 1) * CARDS_PER_PAGE + 1;
  const rangeEnd = Math.min(activePage * CARDS_PER_PAGE, filteredCards.length);

  return (
    <div className="grid gap-4">
      {/* Search and Add card control */}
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
              {selectedIds.size} {selectedIds.size === 1 ? "card" : "cards"}{" "}
              selected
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

      {/* Filter section */}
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
          No cards match your filters.
        </div>
      ) : (
        <>
          {/* Desktop */}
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
                        {format(new Date(card.updatedAt), "MMM d, yyyy")}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Mobile */}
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

          {/* Pagination Footer */}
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

      <CreateCardDialog
        open={isAddOpen}
        onOpenChange={setIsAddOpen}
        onSubmit={submitNewCard}
      />
    </div>
  );
};

export default CardList;
