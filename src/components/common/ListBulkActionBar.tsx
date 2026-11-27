import { Button } from "../ui/button";
import type { BulkAction } from "@/types";

interface ListBulkActionBarProps {
  selectedCount: number;
  itemLabel: string;
  pluralItemLabel?: string;
  bulkActions: BulkAction[];
}

const ListBulkActionBar = ({
  selectedCount,
  itemLabel,
  pluralItemLabel = `${itemLabel}s`,
  bulkActions,
}: ListBulkActionBarProps) => {
  if (selectedCount === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-primary/5 p-3 md:px-4">
      <p className="mr-auto font-semibold" aria-live="polite">
        {selectedCount} {selectedCount === 1 ? itemLabel : pluralItemLabel}{" "}
        selected
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {bulkActions.map(
          ({ key, variant = "default", onClick, icon: Icon, label }) => (
            <Button
              key={key}
              type="button"
              variant={variant}
              className="min-w-28"
              onClick={onClick}
            >
              <Icon />
              {label}
            </Button>
          ),
        )}
      </div>
    </div>
  );
};

export default ListBulkActionBar;
