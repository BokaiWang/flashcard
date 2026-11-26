import CardFilterSelects, {
  type SortOption,
} from "@/components/cardsPage/CardFilterSelects";
import ListBulkActionBar from "@/components/common/ListBulkActionBar";
import ListPagination from "@/components/common/ListPagination";
import LoadingDialog from "@/components/common/LoadingDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toCardListItem } from "@/data/cardsPage.helpers";
import type { DeckType } from "@/types";
import { Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import DeckCardTables from "./DeckCardTables";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFlashcardsFromDeck } from "@/apiServices/deck.apiServices";
import { toast } from "../ui/toast";

const CARDS_PER_PAGE = 10;

interface DeckDetailsContentProps {
  deck: DeckType;
}

const DeckDetailsContent = ({ deck }: DeckDetailsContentProps) => {
  const queryClient = useQueryClient();

  const cards = useMemo(
    () => (deck.flashcards ?? []).map(toCardListItem),
    [deck.flashcards],
  );
  const [search, setSearch] = useState("");
  const [wordType, setWordType] = useState("all");
  const [learningState, setLearningState] = useState("all");
  const [sort, setSort] = useState<SortOption>("updated-desc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  const { mutate: removeCardsFromDeck, isPending: isRemovingCards } =
    useMutation({
      mutationFn: removeFlashcardsFromDeck,
      onSuccess: async (_, { deckId }) => {
        await queryClient.invalidateQueries({ queryKey: ["deck", deckId] });
        setSelectedIds(new Set());
      },
      onError: () =>
        toast.add({
          type: "error",
          title: "Failed",
          description: "Couldn't remove the selected cards. Please try again.",
        }),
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
        [card.word, card.pronunciation, card.meaning].some((value) =>
          value.toLocaleLowerCase().includes(keyword),
        );
      const matchesType = wordType === "all" || card.wordType === wordType;
      const matchesLearningState =
        learningState === "all" || card.learningState === learningState;
      return matchesSearch && matchesType && matchesLearningState;
    });

    return result.sort((a, b) => {
      if (sort === "word-asc") return a.word.localeCompare(b.word, "ja");
      const comparison = a.updatedAt.localeCompare(b.updatedAt);
      return sort === "updated-asc" ? comparison : -comparison;
    });
  }, [cards, learningState, search, sort, wordType]);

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

  const resetPage = () => setCurrentPage(1);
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
  const removeSelected = () => {
    removeCardsFromDeck({
      deckId: deck.id,
      flashcardIds: [...selectedIds.values()],
    });
  };

  const rangeStart =
    filteredCards.length === 0 ? 0 : (activePage - 1) * CARDS_PER_PAGE + 1;
  const rangeEnd = Math.min(activePage * CARDS_PER_PAGE, filteredCards.length);

  return (
    <section className="grid gap-4">
      <LoadingDialog open={isRemovingCards} message="Removing cards…" />

      <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_auto]">
        <label className="relative block">
          <span className="sr-only">Search cards in this deck</span>
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              resetPage();
            }}
            placeholder="Search cards in this deck..."
            className="h-10 rounded-xl border-primary/20 bg-card pl-10"
          />
        </label>

        <CardFilterSelects
          wordType={wordType}
          learningState={learningState}
          wordTypes={wordTypes}
          sort={sort}
          onWordTypeChange={(value) => {
            setWordType(value);
            resetPage();
          }}
          onLearningStateChange={(value) => {
            setLearningState(value);
            resetPage();
          }}
          onSortChange={(value) => {
            setSort(value);
            resetPage();
          }}
        />
      </div>

      {/* TODO: Show "Remove from Deck" only when the current user owns the deck. */}
      <ListBulkActionBar selectedCount={selectedIds.size} itemLabel="card">
        <Button
          disabled={isRemovingCards}
          type="button"
          variant="destructive"
          className="h-10 rounded-xl border border-destructive/30 px-4"
          onClick={removeSelected}
        >
          <Trash2 className="size-4" />
          Remove from Deck
        </Button>
      </ListBulkActionBar>

      {filteredCards.length === 0 ? (
        <div className="rounded-2xl border bg-card p-12 text-center text-muted-foreground shadow-sm">
          {cards.length === 0
            ? "This deck does not contain any cards yet."
            : "No cards match your search and filters."}
        </div>
      ) : (
        <>
          <DeckCardTables
            cards={visibleCards}
            selectedIds={selectedIds}
            allSelected={allVisibleSelected}
            partiallySelected={someVisibleSelected}
            onToggleCard={toggleCard}
            onToggleAll={toggleAllVisible}
          />
          <ListPagination
            currentPage={activePage}
            totalPages={totalPages}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            totalItems={filteredCards.length}
            itemLabel="cards"
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </section>
  );
};

export default DeckDetailsContent;
