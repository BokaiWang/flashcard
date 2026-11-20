import ListCheckbox from "@/components/common/ListCheckbox";
import ListPagination from "@/components/common/ListPagination";
import SelectComponent from "@/components/common/SelectComponent";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toCardListItem } from "@/data/cardsPage.helpers";
import useFlashcards from "@/hooks/useFlashcards";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";
import type { CardSource, Option } from "@/types";
import { Layers3, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import AddCardsList from "./AddCardsList";
import CreateNewCardForm, { CREATE_CARD_FORM_ID } from "./CreateNewCardForm";

const CARDS_PER_PAGE = 10;

type SourceFilter = "all" | CardSource;

const sourceOptions: Option[] = [
  { title: "All Sources", value: "all" },
  { title: "System", value: "System" },
  { title: "My Cards", value: "My Card" },
];

interface AddCardsDialogProps {
  deckId: string;
  deckName: string;
  existingCardIds?: string[];
}

const AddCardsDialog = ({
  deckId,
  deckName,
  existingCardIds = [],
}: AddCardsDialogProps) => {
  const { data: flashcards = [], isError, isPending } = useFlashcards();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [source, setSource] = useState<SourceFilter>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [backendNotice, setBackendNotice] = useState(false);
  const [activeTab, setActiveTab] = useState("existing");

  const existingIds = useMemo(
    () => new Set(existingCardIds),
    [existingCardIds],
  );
  const unaddedCards = useMemo(
    () =>
      flashcards
        .filter((card) => !existingIds.has(card.id))
        .map(toCardListItem),
    [existingIds, flashcards],
  );

  const filteredCards = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase();
    return unaddedCards.filter((card) => {
      const matchesSearch =
        !keyword ||
        [card.word, card.pronunciation, card.meaning, card.example].some(
          (value) => value.toLocaleLowerCase().includes(keyword),
        );
      const matchesSource = source === "all" || card.source === source;
      return matchesSearch && matchesSource;
    });
  }, [unaddedCards, search, source]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCards.length / CARDS_PER_PAGE),
  );
  const activePage = Math.min(currentPage, totalPages);
  const visibleCards = useMemo(() => {
    const start = (activePage - 1) * CARDS_PER_PAGE;
    return filteredCards.slice(start, start + CARDS_PER_PAGE);
  }, [activePage, filteredCards]);
  const allVisibleSelected =
    visibleCards.length > 0 &&
    visibleCards.every((card) => selectedIds.has(card.id));
  const someVisibleSelected = visibleCards.some((card) =>
    selectedIds.has(card.id),
  );
  const rangeStart =
    filteredCards.length === 0 ? 0 : (activePage - 1) * CARDS_PER_PAGE + 1;
  const rangeEnd = Math.min(activePage * CARDS_PER_PAGE, filteredCards.length);

  const resetFilters = () => {
    setSearch("");
    setSource("all");
    setCurrentPage(1);
    setSelectedIds(new Set());
    setBackendNotice(false);
    setActiveTab("existing");
  };
  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) resetFilters();
  };
  const toggleCard = (cardId: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
    setBackendNotice(false);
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
    setBackendNotice(false);
  };
  const addSelectedCards = () => {
    // TODO:(BE): Attach selected flashcard IDs to this deck when that endpoint is available.
    void deckId;
    void selectedIds;
    setBackendNotice(true);
  };
  const createAndAddCard = (flashcard: FlashcardSchema) => {
    // TODO:(BE): Create the flashcard and attach it to this deck when that endpoint is available.
    void deckId;
    void flashcard;
    setBackendNotice(true);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={<Button variant="outline" className="h-11 rounded-xl px-5" />}
      >
        <Plus className="size-5" />
        Add Cards
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-5xl grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl p-0 md:max-h-[calc(100dvh-2rem)] md:w-[calc(100%-2rem)]">
        <DialogHeader className="border-b px-5 py-5 pr-14 md:px-7">
          <DialogTitle className="text-xl md:text-2xl">
            Add Cards to “{deckName}”
          </DialogTitle>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto p-4 md:p-6">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(String(value))}
            className="gap-4"
          >
            <TabsList className="grid h-auto w-full grid-cols-2 overflow-hidden rounded-xl border bg-card p-0 shadow-sm md:max-w-xl">
              <TabsTrigger
                value="existing"
                className="px-2 text-xs font-semibold text-muted-foreground shadow-none md:px-3 md:text-sm"
              >
                <Layers3 className="size-5" />
                Select Existing Cards
              </TabsTrigger>
              <TabsTrigger
                value="create"
                className="px-2 text-xs font-semibold text-muted-foreground shadow-none md:px-3 md:text-sm"
              >
                <Plus className="size-5" />
                Create New Card
              </TabsTrigger>
            </TabsList>

            <TabsContent value="existing" className="grid gap-4">
              <label className="relative block">
                <span className="sr-only">Search existing cards</span>
                <Search className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by word, meaning, or example..."
                  className="h-10 rounded-xl border-primary/20 bg-card pl-10"
                />
              </label>

              <div className="w-44">
                <SelectComponent
                  value={source}
                  options={sourceOptions}
                  onSelect={(value) => {
                    setSource(value as SourceFilter);
                    setCurrentPage(1);
                  }}
                  className="h-10! rounded-xl bg-card text-sm"
                />
              </div>

              <div className="flex items-center gap-3 px-1 font-semibold">
                <div className="md:hidden">
                  <ListCheckbox
                    checked={allVisibleSelected}
                    indeterminate={someVisibleSelected && !allVisibleSelected}
                    onChange={toggleAllVisible}
                    label="Select all visible cards"
                  />
                </div>
                <span aria-live="polite">{selectedIds.size} selected</span>
              </div>

              {isPending ? (
                <div className="grid gap-2">
                  {Array.from({ length: CARDS_PER_PAGE }, (_, index) => (
                    <Skeleton key={index} className="h-14 w-full rounded-xl" />
                  ))}
                </div>
              ) : isError ? (
                <div className="rounded-xl border p-10 text-center text-muted-foreground">
                  Cards could not be loaded.
                </div>
              ) : filteredCards.length === 0 ? (
                <div className="rounded-xl border p-10 text-center text-muted-foreground">
                  No available cards match your search.
                </div>
              ) : (
                <>
                  <AddCardsList
                    cards={visibleCards}
                    selectedIds={selectedIds}
                    allSelected={allVisibleSelected}
                    partiallySelected={someVisibleSelected}
                    onToggleCard={toggleCard}
                    onToggleAll={toggleAllVisible}
                  />
                  {totalPages > 1 ? (
                    <ListPagination
                      currentPage={activePage}
                      totalPages={totalPages}
                      rangeStart={rangeStart}
                      rangeEnd={rangeEnd}
                      totalItems={filteredCards.length}
                      itemLabel="cards"
                      onPageChange={setCurrentPage}
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Showing {rangeStart}–{rangeEnd} of {filteredCards.length}{" "}
                      cards
                    </p>
                  )}
                </>
              )}
            </TabsContent>

            <TabsContent value="create" className="pt-1">
              <CreateNewCardForm
                onSubmit={createAndAddCard}
                onChange={() => setBackendNotice(false)}
              />
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-3 border-t bg-background p-4 md:flex md:px-6">
          {backendNotice && (
            <p className="col-span-2 mr-auto self-center text-sm text-destructive">
              {activeTab === "existing"
                ? "Backend integration is required to add the selected cards."
                : "Backend integration is required to create and add this card."}
            </p>
          )}
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="h-11 min-w-36 rounded-xl"
              />
            }
          >
            Cancel
          </DialogClose>
          {activeTab === "existing" && (
            <Button
              type="button"
              className="h-11 min-w-40 rounded-xl"
              disabled={selectedIds.size === 0}
              onClick={addSelectedCards}
              title="Requires a backend endpoint to attach cards to a deck"
            >
              {selectedIds.size > 0
                ? `Add ${selectedIds.size} Cards`
                : "Add Cards"}
            </Button>
          )}
          {activeTab === "create" && (
            <Button
              type="submit"
              form={CREATE_CARD_FORM_ID}
              className="h-11 min-w-40 rounded-xl"
              title="Requires backend endpoints to create and attach the card"
            >
              Create & Add
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddCardsDialog;
