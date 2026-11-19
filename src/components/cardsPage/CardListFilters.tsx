import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type SourceFilter = "all" | "mine" | "system";
export type SortOption = "updated-desc" | "updated-asc" | "word-asc";

interface CardListFiltersProps {
  source: SourceFilter;
  wordType: string;
  learningState: string;
  sort: SortOption;
  wordTypes: string[];
  onSourceChange: (source: SourceFilter) => void;
  onWordTypeChange: (wordType: string) => void;
  onLearningStateChange: (learningState: string) => void;
  onSortChange: (sort: SortOption) => void;
}

const CardListFilters = ({
  source,
  wordType,
  learningState,
  sort,
  wordTypes,
  onSourceChange,
  onWordTypeChange,
  onLearningStateChange,
  onSortChange,
}: CardListFiltersProps) => (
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
          aria-pressed={source === value}
          onClick={() => onSourceChange(value)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            source === value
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
          if (value !== null) onWordTypeChange(value);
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
          if (value !== null) onLearningStateChange(value);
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
          if (value !== null) onSortChange(value as SortOption);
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
);

export default CardListFilters;
