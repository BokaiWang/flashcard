import CardFilterSelects, { type SortOption } from "./CardFilterSelects";
import CardSourceFilter, { type SourceFilter } from "./CardSourceFilter";

interface CardListFiltersProps {
  source?: SourceFilter;
  wordType: string;
  learningState: string;
  sort: SortOption;
  wordTypes: string[];
  onSourceChange?: (source: SourceFilter) => void;
  onWordTypeChange: (wordType: string) => void;
  onLearningStateChange: (learningState: string) => void;
  onSortChange?: (sort: SortOption) => void;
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
    {source && onSourceChange && (
      <CardSourceFilter source={source} onSourceChange={onSourceChange} />
    )}
    <CardFilterSelects
      wordType={wordType}
      learningState={learningState}
      wordTypes={wordTypes}
      sort={sort}
      onWordTypeChange={onWordTypeChange}
      onLearningStateChange={onLearningStateChange}
      onSortChange={onSortChange}
    />
  </div>
);

export default CardListFilters;
