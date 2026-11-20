export type SourceFilter = "all" | "mine" | "system";

interface CardSourceFilterProps {
  source: SourceFilter;
  onSourceChange: (source: SourceFilter) => void;
}

const sourceOptions = [
  ["all", "All Cards"],
  ["mine", "My Cards"],
  ["system", "System Cards"],
] as const;

const CardSourceFilter = ({
  source,
  onSourceChange,
}: CardSourceFilterProps) => (
  <div
    className="grid grid-cols-3 rounded-xl border bg-card p-1 md:flex md:w-fit"
    aria-label="Filter cards by source"
  >
    {sourceOptions.map(([value, label]) => (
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
);

export default CardSourceFilter;
