import { removeFlashcardsFromDeck } from "@/apiServices/deck.apiServices";
import {
  cloneFlashcards,
  deleteManyFlashcards,
} from "@/apiServices/flashcard.apiServices";
import { Skeleton } from "@/components/ui/skeleton";
import ListPagination from "@/components/common/ListPagination";
import ListBulkActionBar from "@/components/common/ListBulkActionBar";
import LoadingDialog from "@/components/common/LoadingDialog";
import { toast } from "@/components/ui/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import CardListFilters from "./CardListFilters";
import type { SortOption } from "./CardFilterSelects";
import type { SourceFilter } from "./CardSourceFilter";
import CardListToolbar from "./CardListToolbar";
import CardTableDesktop from "./CardTableDesktop";
import CardTableMobile from "./CardTableMobile";
import CreateCardDialog from "./CreateCardDialog";
import {
  compareDifficultCards,
  getCardListBulkActions,
  isDifficultCard,
  toCardListItem,
} from "@/data/cardsPage.helpers";
import { getDeckCardListBulkActions } from "@/data/decksPage.helpers";
import type { CardListItem, FlashcardType } from "@/types";
import CardDetails from "./CardDetails";

const CARDS_PER_PAGE = 10;

type CardListProps = {
  flashcards: FlashcardType[];
  deckId?: string;
  isError?: boolean;
  isPending?: boolean;
  difficultOnly?: boolean;
};

const CardList = ({
  flashcards,
  deckId,
  isError,
  isPending,
  difficultOnly = false,
}: CardListProps) => {
  const isDeck = deckId !== undefined;
  const cardListItems = useMemo(
    () => {
      const cards = flashcards.map(toCardListItem);
      return difficultOnly ? cards.filter(isDifficultCard) : cards;
    },
    [difficultOnly, flashcards],
  );

  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [wordType, setWordType] = useState("all");
  const [learningState, setLearningState] = useState("all");
  const [sort, setSort] = useState<SortOption>("updated-desc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [detailCard, setDetailCard] = useState<CardListItem | null>(null);

  const wordTypes = useMemo(
    () =>
      Array.from(new Set(cardListItems.map((card) => card.wordType))).sort(),
    [cardListItems],
  );

  const filteredCards = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase();
    const result = cardListItems.filter((card) => {
      const searchableFields = [card.word, card.pronunciation, card.meaning];
      if (!isDeck) searchableFields.push(card.example);
      const matchesSearch =
        !keyword ||
        searchableFields.some((value) =>
          value.toLocaleLowerCase().includes(keyword),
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

    if (difficultOnly) return result.sort(compareDifficultCards);

    return result.sort((a, b) => {
      if (sort === "word-asc") return a.word.localeCompare(b.word, "ja");
      const comparison = a.updatedAt.localeCompare(b.updatedAt);
      return sort === "updated-asc" ? comparison : -comparison;
    });
  }, [
    cardListItems,
    difficultOnly,
    isDeck,
    learningState,
    search,
    sort,
    sourceFilter,
    wordType,
  ]);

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

  const resetAfterCreate = () => {
    setSourceFilter("all");
    setSort("updated-desc");
    setCurrentPage(1);
  };

  const queryClient = useQueryClient();
  const { mutate: deleteCards, isPending: isDeletingCards } = useMutation({
    mutationFn: deleteManyFlashcards,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
      setSelectedIds(new Set());
    },
  });
  const { mutate: cloneCards, isPending: isCloningCards } = useMutation({
    mutationFn: cloneFlashcards,
    onSuccess: async ({ clones, unavailableFlashcardIds }) => {
      setSelectedIds(new Set());
      const clonedCount = clones.length;
      const unavailableCount = unavailableFlashcardIds.length;
      if (clonedCount === 0) {
        toast.add({
          type: "error",
          description: "None of the selected cards were available to clone.",
        });
        return;
      }

      await queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
      toast.add({
        type: "success",
        description:
          unavailableCount > 0
            ? `Cloned ${clonedCount} of ${clonedCount + unavailableCount} selected cards. The remaining cards were unavailable.`
            : `${clonedCount} ${clonedCount === 1 ? "card" : "cards"} cloned.`,
      });
    },
    onError: () =>
      toast.add({
        type: "error",
        description: "Couldn't clone the selected cards. Please try again.",
      }),
  });
  const { mutate: removeCardsFromDeck, isPending: isRemovingCards } =
    useMutation({
      mutationFn: removeFlashcardsFromDeck,
      onSuccess: (_, { deckId }) => {
        queryClient.invalidateQueries({ queryKey: ["deck", deckId] });
        setSelectedIds(new Set());
      },
      onError: () =>
        toast.add({
          type: "error",
          title: "Failed",
          description: "Couldn't remove the selected cards. Please try again.",
        }),
    });

  const isLibraryActionPending = isCloningCards || isDeletingCards;
  const bulkActions = isDeck
    ? getDeckCardListBulkActions({
        remove: () => {
          removeCardsFromDeck({
            deckId,
            flashcardIds: [...selectedIds],
          });
        },
      })
    : getCardListBulkActions({
        cloneCards: () => {
          if (!isLibraryActionPending) cloneCards([...selectedIds]);
        },
        deleteCards: () => {
          if (!isLibraryActionPending) deleteCards([...selectedIds]);
        },
      });

  const rangeStart =
    filteredCards.length === 0 ? 0 : (activePage - 1) * CARDS_PER_PAGE + 1;
  const rangeEnd = Math.min(activePage * CARDS_PER_PAGE, filteredCards.length);

  return (
    <div className="grid gap-4">
      <LoadingDialog
        open={isDeck ? isRemovingCards : isLibraryActionPending}
        message={isCloningCards ? "Cloning cards…" : undefined}
      />
      <CardListToolbar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          resetToFirstPage();
        }}
        inDeck={isDeck}
        onAddCard={isDeck || difficultOnly ? undefined : () => setIsAddOpen(true)}
      />

      <ListBulkActionBar
        selectedCount={selectedIds.size}
        itemLabel="card"
        bulkActions={bulkActions}
      />

      <CardListFilters
        source={isDeck ? undefined : sourceFilter}
        wordType={wordType}
        learningState={learningState}
        sort={sort}
        wordTypes={wordTypes}
        onSourceChange={(value) => {
          setSourceFilter(value);
          resetToFirstPage();
        }}
        onWordTypeChange={(value) => {
          setWordType(value);
          resetToFirstPage();
        }}
        onLearningStateChange={(value) => {
          setLearningState(value);
          resetToFirstPage();
        }}
        onSortChange={
          difficultOnly
            ? undefined
            : (value) => {
                setSort(value);
                resetToFirstPage();
              }
        }
      />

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
          {difficultOnly && cardListItems.length === 0
            ? "No difficult words yet. Missed words will appear here after a test."
            : isDeck && cardListItems.length === 0
            ? "This deck does not contain any cards yet."
            : isDeck
              ? "No cards match your search and filters."
              : "No cards match your filters."}
        </div>
      ) : (
        <>
          <CardTableDesktop
            cards={visibleCards}
            showMisses={difficultOnly}
            selectedIds={selectedIds}
            allSelected={allVisibleSelected}
            partiallySelected={someVisibleSelected}
            onToggleCard={toggleCard}
            onToggleAll={toggleAllVisible}
            onCardClick={setDetailCard}
          />
          <CardTableMobile
            cards={visibleCards}
            showMisses={difficultOnly}
            selectedIds={selectedIds}
            onToggleCard={toggleCard}
            onCardClick={setDetailCard}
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
      {!isDeck && !difficultOnly && (
        <CreateCardDialog
          open={isAddOpen}
          onOpenChange={setIsAddOpen}
          onCreated={resetAfterCreate}
        />
      )}
      {detailCard && (
        <CardDetails
          card={detailCard}
          open
          onOpenChange={(nextOpen) => {
            if (!nextOpen) setDetailCard(null);
          }}
          readOnly={isDeck}
        />
      )}
    </div>
  );
};

export default CardList;
