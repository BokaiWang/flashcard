import ListBulkActionBar from "@/components/common/ListBulkActionBar";
import ListPagination from "@/components/common/ListPagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toCardListItem } from "@/data/cardsPage.helpers";
import { LearningState, type DeckType } from "@/types";
import { Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import DeckCardTables from "./DeckCardTables";

const CARDS_PER_PAGE = 10;

interface DeckDetailsContentProps {
  deck: DeckType;
}

const DeckDetailsContent = ({ deck }: DeckDetailsContentProps) => {
  const cards = useMemo(
    () => (deck.flashcards ?? []).map(toCardListItem),
    [deck.flashcards],
  );
  const [search, setSearch] = useState("");
  const [wordType, setWordType] = useState("all");
  const [learningState, setLearningState] = useState("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  const wordTypes = useMemo(
    () => Array.from(new Set(cards.map((card) => card.wordType))).sort(),
    [cards],
  );

  const filteredCards = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase();
    return cards.filter((card) => {
      if (hiddenIds.has(card.id)) return false;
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
  }, [cards, hiddenIds, learningState, search, wordType]);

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
    setHiddenIds((current) => new Set([...current, ...selectedIds]));
    setSelectedIds(new Set());
  };

  const rangeStart =
    filteredCards.length === 0 ? 0 : (activePage - 1) * CARDS_PER_PAGE + 1;
  const rangeEnd = Math.min(
    activePage * CARDS_PER_PAGE,
    filteredCards.length,
  );

  return (
    <section className="grid gap-4">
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

        <div className="grid grid-cols-2 gap-3">
          <Select
            value={wordType}
            onValueChange={(value) => {
              if (value !== null) {
                setWordType(value);
                resetPage();
              }
            }}
          >
            <SelectTrigger className="h-10! w-full rounded-xl bg-card lg:w-48">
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
              if (value !== null) {
                setLearningState(value);
                resetPage();
              }
            }}
          >
            <SelectTrigger className="h-10! w-full rounded-xl bg-card lg:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Learning States</SelectItem>
              <SelectItem value={LearningState.NEW}>New</SelectItem>
              <SelectItem value={LearningState.UNKNOWN}>Unknown</SelectItem>
              <SelectItem value={LearningState.FAMILIAR}>Familiar</SelectItem>
              <SelectItem value={LearningState.MASTERED}>Mastered</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <ListBulkActionBar selectedCount={selectedIds.size} itemLabel="card">
        <Button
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
