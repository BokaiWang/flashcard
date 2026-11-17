import { createDeck, deleteDecks } from "@/apiServices/deck.apiServices";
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
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useCurrentUser from "@/hooks/useCurrentUser";
import useDecks from "@/hooks/useDecks";
import { routes } from "@/routes.constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Check, ChevronRight, Minus, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type SubmitEvent } from "react";
import { Link } from "react-router";

const DECKS_PER_PAGE = 5;

interface DeckCheckboxProps {
  checked: boolean;
  label: string;
  indeterminate?: boolean;
  onChange: () => void;
}

const DeckCheckbox = ({
  checked,
  label,
  indeterminate = false,
  onChange,
}: DeckCheckboxProps) => {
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

const DeckList = () => {
  const queryClient = useQueryClient();
  const { data: user } = useCurrentUser();
  const { data: decks = [], isError, isPending } = useDecks();
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deckName, setDeckName] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredDecks = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return keyword
      ? decks.filter((deck) => deck.name.toLowerCase().includes(keyword))
      : decks;
  }, [decks, search]);
  const totalPages = Math.max(
    1,
    Math.ceil(filteredDecks.length / DECKS_PER_PAGE),
  );
  const activePage = Math.min(currentPage, totalPages);
  const visibleDecks = useMemo(() => {
    const startIndex = (activePage - 1) * DECKS_PER_PAGE;
    return filteredDecks.slice(startIndex, startIndex + DECKS_PER_PAGE);
  }, [activePage, filteredDecks]);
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

  const selectedDecks = decks.filter((deck) => selectedIds.has(deck.id));
  const deletableDecks = selectedDecks.filter(
    (deck) => deck.ownerId === user?.id,
  );
  const allVisibleSelected =
    visibleDecks.length > 0 &&
    visibleDecks.every((deck) => selectedIds.has(deck.id));
  const someVisibleSelected = visibleDecks.some((deck) =>
    selectedIds.has(deck.id),
  );
  const allDecksSelected =
    decks.length > 0 && decks.every((deck) => selectedIds.has(deck.id));
  const someDecksSelected = decks.some((deck) => selectedIds.has(deck.id));

  const createMutation = useMutation({
    mutationFn: createDeck,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deckData"] });
      setDeckName("");
      setIsCreateOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDecks,
    onSuccess: (_, deckIds) => {
      queryClient.invalidateQueries({ queryKey: ["deckData"] });
      setSelectedIds((current) => {
        const next = new Set(current);
        deckIds.forEach((deckId) => next.delete(deckId));
        return next;
      });
    },
  });

  const toggleDeck = (deckId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(deckId)) next.delete(deckId);
      else next.add(deckId);
      return next;
    });
  };

  const toggleAllVisible = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      visibleDecks.forEach((deck) => {
        if (allVisibleSelected) next.delete(deck.id);
        else next.add(deck.id);
      });
      return next;
    });
  };

  const toggleAllDecks = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      decks.forEach((deck) => {
        if (allDecksSelected) next.delete(deck.id);
        else next.add(deck.id);
      });
      return next;
    });
  };

  const submitNewDeck = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = deckName.trim();
    if (name) createMutation.mutate(name);
  };

  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search decks..."
            aria-label="Search decks"
            className="h-12 rounded-xl border-primary/20 bg-card pl-10 text-base"
          />
        </div>
        <Button
          size="lg"
          className="h-12 rounded-xl px-5"
          onClick={() => setIsCreateOpen(true)}
          disabled={!user}
        >
          <Plus className="size-5" />
          Create Deck
        </Button>
      </div>

      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-primary/5 p-3 sm:px-4">
          <div className="mr-auto flex items-center gap-3 font-semibold">
            <span>{selectedIds.size} selected</span>
          </div>
          <Button
            variant="destructive"
            className="min-w-28 border border-destructive/30"
            disabled={deletableDecks.length === 0 || deleteMutation.isPending}
            onClick={() =>
              deleteMutation.mutate(deletableDecks.map((deck) => deck.id))
            }
          >
            <Trash2 /> Delete
          </Button>
        </div>
      )}

      {deleteMutation.isError && (
        <p className="text-sm text-destructive">
          One or more decks could not be deleted.
        </p>
      )}

      {isPending ? (
        <div className="grid gap-2">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} className="h-16 w-full" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
          Decks could not be loaded.
        </div>
      ) : filteredDecks.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
          No decks match your search.
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="w-14 pl-4">
                    <DeckCheckbox
                      checked={allVisibleSelected}
                      indeterminate={someVisibleSelected && !allVisibleSelected}
                      onChange={toggleAllVisible}
                      label="Select all visible decks"
                    />
                  </TableHead>
                  <TableHead>Deck name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-center">Flashcards</TableHead>
                  <TableHead>Last updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleDecks.map((deck) => {
                  const selected = selectedIds.has(deck.id);
                  return (
                    <TableRow
                      key={deck.id}
                      data-state={selected ? "selected" : undefined}
                      className="h-16 data-[state=selected]:bg-primary/5"
                    >
                      <TableCell className="pl-4">
                        <DeckCheckbox
                          checked={selected}
                          onChange={() => toggleDeck(deck.id)}
                          label={`Select ${deck.name}`}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="min-w-0">
                            <Link
                              to={`${routes.decksPage}/${deck.id}`}
                              className="font-semibold text-primary underline-offset-4 hover:underline"
                            >
                              {deck.name}
                            </Link>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-primary"
                        >
                          {deck.ownerId ? "My Deck" : "System"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center font-medium tabular-nums">
                        {deck.flashcardCount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        {deck.ownerId && deck.updatedAt
                          ? format(new Date(deck.updatedAt), "MMM d, yyyy")
                          : "—"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center gap-3 rounded-xl border bg-card p-3 md:hidden">
            <DeckCheckbox
              checked={allDecksSelected}
              indeterminate={someDecksSelected && !allDecksSelected}
              onChange={toggleAllDecks}
              label="Select all decks"
            />
            <span className="font-medium">Select all decks</span>
            <span className="ml-auto text-sm text-muted-foreground">
              {decks.length}
            </span>
          </div>

          <div className="divide-y overflow-hidden rounded-xl border bg-card md:hidden">
            {visibleDecks.map((deck) => {
              const selected = selectedIds.has(deck.id);
              return (
                <div
                  key={deck.id}
                  className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 p-3 ${selected ? "bg-primary/5" : ""}`}
                >
                  <DeckCheckbox
                    checked={selected}
                    onChange={() => toggleDeck(deck.id)}
                    label={`Select ${deck.name}`}
                  />
                  <Link
                    to={`${routes.decksPage}/${deck.id}`}
                    className="min-w-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <p className="truncate text-sm font-semibold">
                      {deck.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {deck.ownerId ? "My Deck" : "System"} ·{" "}
                      {deck.flashcardCount.toLocaleString()} cards
                    </p>
                  </Link>
                  <Link
                    to={`${routes.decksPage}/${deck.id}`}
                    aria-label={`Open ${deck.name}`}
                    className="rounded-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronRight className="size-5" />
                  </Link>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Deck pagination"
              className="flex flex-col items-center justify-between gap-3 sm:flex-row"
            >
              <p className="text-sm text-muted-foreground">
                Showing {(activePage - 1) * DECKS_PER_PAGE + 1}–
                {Math.min(activePage * DECKS_PER_PAGE, filteredDecks.length)} of{" "}
                {filteredDecks.length} decks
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

      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <form onSubmit={submitNewDeck} className="grid gap-5">
            <DialogHeader>
              <DialogTitle>Create a deck</DialogTitle>
              <DialogDescription>
                Give your new flashcard deck a clear, memorable name.
              </DialogDescription>
            </DialogHeader>
            <div>
              <label htmlFor="deck-name" className="mb-2 block font-medium">
                Deck name
              </label>
              <Input
                id="deck-name"
                value={deckName}
                onChange={(event) => setDeckName(event.target.value)}
                placeholder="e.g. Japanese travel phrases"
                maxLength={100}
                autoFocus
              />
              {createMutation.isError && (
                <p className="mt-2 text-sm text-destructive">
                  This deck could not be created. Try another name.
                </p>
              )}
            </div>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="ghost" />}>
                Cancel
              </DialogClose>
              <Button
                type="submit"
                disabled={!deckName.trim() || createMutation.isPending}
              >
                Create Deck
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DeckList;
