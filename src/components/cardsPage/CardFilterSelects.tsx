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
  onSortChange: (sort: SortOption) => void;
}

const learningStateOptions: Option[] = [
  { title: "All Learning States", value: "all" },
  { title: "New", value: LearningState.NEW },
  { title: "Unknown", value: LearningState.UNKNOWN },
  { title: "Familiar", value: LearningState.FAMILIAR },
  { title: "Mastered", value: LearningState.MASTERED },
];

const sortOptions: Option[] = [
  { title: "Newest updated", value: "updated-desc" },
  { title: "Oldest updated", value: "updated-asc" },
  { title: "Word A–Z", value: "word-asc" },
];

const selectClassName = "h-10! rounded-xl bg-card text-sm sm:w-44";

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
    { title: "All Word Types", value: "all" },
    ...wordTypes.map((type) => ({ title: type, value: type })),
  ];

  return (
    <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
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
      <SelectComponent
        value={sort}
        placeholder="Sort cards"
        options={sortOptions}
        onSelect={(value) => onSortChange(value as SortOption)}
        className="h-10! rounded-xl bg-card text-sm sm:w-40"
      />
    </div>
  );
};

export default CardFilterSelects;
