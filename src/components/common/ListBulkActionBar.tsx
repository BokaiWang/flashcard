import type { ReactNode } from "react";

interface ListBulkActionBarProps {
  selectedCount: number;
  itemLabel: string;
  pluralItemLabel?: string;
  children: ReactNode;
}

const ListBulkActionBar = ({
  selectedCount,
  itemLabel,
  pluralItemLabel = `${itemLabel}s`,
  children,
}: ListBulkActionBarProps) => {
  if (selectedCount === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-primary/5 p-3 sm:px-4">
      <p className="mr-auto font-semibold" aria-live="polite">
        {selectedCount}{" "}
        {selectedCount === 1 ? itemLabel : pluralItemLabel} selected
      </p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
};

export default ListBulkActionBar;
