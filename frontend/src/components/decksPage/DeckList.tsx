import {
  cloneDecks,
  createDeck,
  deleteDecks,
} from "@/apiServices/deck.apiServices";
import DataTable from "@/components/common/DataTable";
import type { ListPaginationProps } from "@/components/common/ListPagination";
import SourceBadge from "@/components/common/SourceBadge";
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
import ListBulkActionBar from "@/components/common/ListBulkActionBar";
import { Skeleton } from "@/components/ui/skeleton";
import useCurrentUser from "@/hooks/useCurrentUser";
import useDecks from "@/hooks/useDecks";
import { routes } from "@/routes.constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTable } from "@tanstack/react-table";
import { ChevronRight, Plus, Search } from "lucide-react";
import { useEffect, useState, type SubmitEvent } from "react";
import { Link } from "react-router";
import { toast } from "../ui/toast";
import { getDeckListBulkActions } from "@/data/decksPage.helpers";
import LoadingDialog from "../common/LoadingDialog";
import {
  columns,
  DECKS_PER_PAGE,
  emptyDecks,
  features,
} from "@/data/decksPage.constants";

const DeckList = () => {
  const queryClient = useQueryClient();
  const { data: user } = useCurrentUser();
  const { data: decks = emptyDecks, isError, isPending } = useDecks();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deckName, setDeckName] = useState("");
  const table = useTable({
    features,
    columns,
    data: decks,
    getRowId: (deck) => deck.id,
    autoResetPageIndex: false,
    initialState: { pagination: { pageIndex: 0, pageSize: DECKS_PER_PAGE } },
  });
  const nameColumn = table.getColumn("name");
  const visibleRows = table.getRowModel().rows;
  const totalItems = table.getFilteredRowModel().rows.length;
  const totalPages = Math.max(1, table.getPageCount());
  const { pageIndex, pageSize } = table.state.pagination;
  const selectedRows = table.getSelectedRowModel().flatRows;
  const deletableRows = user
    ? selectedRows.filter(({ original }) => original.ownerId === user.id)
    : [];
  const allDecksSelected =
    decks.length > 0 && selectedRows.length === decks.length;

  useEffect(() => {
    if (pageIndex >= totalPages) table.setPageIndex(totalPages - 1);
  }, [pageIndex, table, totalPages]);

  const createMutation = useMutation({
    mutationFn: createDeck,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["decks"] });
      setDeckName("");
      setIsCreateOpen(false);
    },
  });

  const { mutate: deleteDecksMutate, isPending: isDeletingDecks } = useMutation(
    {
      mutationFn: deleteDecks,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["decks"] });
        table.resetRowSelection();
      },
    },
  );

  const { mutate: cloneDecksMutate, isPending: isCloning } = useMutation({
    mutationFn: cloneDecks,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["decks"] });
      table.resetRowSelection();
      toast.add({
        type: "success",
        description: "Decks cloned successfully",
      });
    },
    onError: () => {
      toast.add({
        title: "Failed",
        description: "Couldn't clone this deck. Please try again",
      });
    },
  });

  const toggleAllDecks = () => {
    table.setRowSelection(
      allDecksSelected
        ? {}
        : Object.fromEntries(decks.map(({ id }) => [id, true])),
    );
  };

  const submitNewDeck = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = deckName.trim();
    if (name) createMutation.mutate(name);
  };

  const bulkActions = getDeckListBulkActions({
    cloneDecks: () => cloneDecksMutate(selectedRows.map((row) => row.id)),
    deleteDecks: () => deleteDecksMutate(deletableRows.map((row) => row.id)),
  });

  const shouldShowLoader = isCloning || isDeletingDecks;
  const pagination: ListPaginationProps = {
    currentPage: pageIndex + 1,
    totalPages,
    rangeStart: pageIndex * pageSize + 1,
    rangeEnd: pageIndex * pageSize + visibleRows.length,
    totalItems,
    itemLabel: "decks",
    onPageChange: (page) => table.setPageIndex(page - 1),
  };

  return (
    <div className="grid gap-4">
      <LoadingDialog open={shouldShowLoader} />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={(nameColumn?.getFilterValue() as string | undefined) ?? ""}
            onChange={(event) => {
              nameColumn?.setFilterValue(event.target.value);
              table.setPageIndex(0);
            }}
            placeholder="Search decks..."
            aria-label="Search decks"
            className="h-10 rounded-xl border-primary/20 bg-card pl-10"
          />
        </div>
        <Button
          size="lg"
          className="h-10 rounded-xl px-5"
          onClick={() => setIsCreateOpen(true)}
          disabled={!user}
        >
          <Plus className="size-4" />
          Create Deck
        </Button>
      </div>

      <ListBulkActionBar
        selectedCount={selectedRows.length}
        itemLabel="deck"
        bulkActions={bulkActions}
      />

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
      ) : totalItems === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
          No decks match your search.
        </div>
      ) : (
        <DataTable
          desktop={{
            table,
            isRowSelected: (row) => row.getIsSelected(),
          }}
          mobile={{
            rows: visibleRows,
            getRowId: (row) => row.id,
            rowSelection: {
              isSelected: (row) => row.getIsSelected(),
              getLabel: (row) => `Select ${row.original.name}`,
              onToggle: (row) => row.toggleSelected(),
            },
            selectAll: {
              checked: allDecksSelected,
              indeterminate: selectedRows.length > 0 && !allDecksSelected,
              onChange: toggleAllDecks,
              label: "Select all decks",
              totalItems: decks.length,
            },
            renderRow: (row) => {
              const deck = row.original;
              return (
                <>
                  <Link
                    to={`${routes.decksPage}/${deck.id}`}
                    className="min-w-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <p className="truncate text-sm font-semibold">
                      {deck.name}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <SourceBadge
                        source={deck.ownerId ? "My Deck" : "System"}
                      />
                      <span>{deck.flashcardCount.toLocaleString()} cards</span>
                    </div>
                  </Link>
                  <Link
                    to={`${routes.decksPage}/${deck.id}`}
                    aria-label={`Open ${deck.name}`}
                    className="rounded-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronRight className="size-5" />
                  </Link>
                </>
              );
            },
          }}
          pagination={pagination}
        />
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
