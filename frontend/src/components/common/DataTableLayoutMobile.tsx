import { cn } from "@/lib/utils";
import type { ComponentProps, Key, ReactNode } from "react";
import ListCheckbox from "./ListCheckbox";

export type DataTableLayoutMobileProps<TRow> = {
  rows: readonly TRow[];
  getRowId: (row: TRow) => Key;
  renderRow: (row: TRow) => ReactNode;
  rowSelection: {
    isSelected: (row: TRow) => boolean;
    getLabel: (row: TRow) => string;
    onToggle: (row: TRow) => void;
    checkboxClassName?: string;
  };
  selectAll?: ComponentProps<typeof ListCheckbox> & { totalItems: number };
  rowClassName?: string;
};

function DataTableLayoutMobile<TRow>({
  rows,
  getRowId,
  renderRow,
  rowSelection,
  selectAll,
  rowClassName,
}: DataTableLayoutMobileProps<TRow>) {
  return (
    <>
      {selectAll && (
        <div className="flex items-center gap-3 rounded-xl border bg-card p-3">
          <ListCheckbox
            checked={selectAll.checked}
            indeterminate={selectAll.indeterminate}
            label={selectAll.label}
            onChange={selectAll.onChange}
          />
          <span className="font-medium">{selectAll.label}</span>
          <span className="ml-auto text-sm text-muted-foreground">
            {selectAll.totalItems}
          </span>
        </div>
      )}
      <div className="divide-y overflow-hidden rounded-xl border bg-card">
        {rows.map((row) => {
          const selected = rowSelection.isSelected(row);
          return (
            <div
              key={getRowId(row)}
              data-state={selected ? "selected" : undefined}
              className={cn(
                "grid grid-cols-[auto_1fr_auto] items-center gap-3 p-3 data-[state=selected]:bg-primary/5",
                rowClassName,
              )}
            >
              <div className={rowSelection.checkboxClassName}>
                <ListCheckbox
                  checked={selected}
                  label={rowSelection.getLabel(row)}
                  onChange={() => rowSelection.onToggle(row)}
                />
              </div>
              {renderRow(row)}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default DataTableLayoutMobile;
