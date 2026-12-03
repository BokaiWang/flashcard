import SelectComponent from "@/components/common/SelectComponent";
import { LearningState, type Option } from "@/types";

export type SortOption = "updated-desc" | "updated-asc" | "word-asc";

interface CardFilterSelectsProps {
  wordType: string;
  learningState: string;
  wordTypes: string[];
  sort: SortOption;
  onWordTypeChange: (wordType: string) => void;
  onLearningStateChange: (learningState: string) => void;
  onSortChange?: (sort: SortOption) => void;
}

const learningStateOptions: Option[] = [
  { label: "All Learning States", value: "all" },
  { label: "New", value: LearningState.NEW },
  { label: "Unknown", value: LearningState.UNKNOWN },
  { label: "Familiar", value: LearningState.FAMILIAR },
  { label: "Mastered", value: LearningState.MASTERED },
];

const sortOptions: Option[] = [
  { label: "Newest updated", value: "updated-desc" },
  { label: "Oldest updated", value: "updated-asc" },
  { label: "Word A–Z", value: "word-asc" },
];

const selectClassName = "h-10! rounded-xl bg-card text-sm md:w-44";

const CardFilterSelects = ({
  wordType,
  learningState,
  wordTypes,
  sort,
  onWordTypeChange,
  onLearningStateChange,
  onSortChange,
}: CardFilterSelectsProps) => {
  const wordTypeOptions: Option[] = [
    { label: "All Word Types", value: "all" },
    ...wordTypes.map((type) => ({ label: type, value: type })),
  ];

  return (
    <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap">
      <SelectComponent
        value={wordType}
        placeholder="All Word Types"
        options={wordTypeOptions}
        onSelect={onWordTypeChange}
        className={selectClassName}
      />
      <SelectComponent
        value={learningState}
        placeholder="All Learning States"
        options={learningStateOptions}
        onSelect={onLearningStateChange}
        className={selectClassName}
      />
      {onSortChange && (
        <SelectComponent
          value={sort}
          placeholder="Sort cards"
          options={sortOptions}
          onSelect={(value) => onSortChange(value as SortOption)}
          className="h-10! rounded-xl bg-card text-sm md:w-40"
        />
      )}
    </div>
  );
};

export default CardFilterSelects;
