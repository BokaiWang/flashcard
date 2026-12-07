import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type {
  ReactTable,
  Row,
  RowData,
  TableFeatures,
} from "@tanstack/react-table";

export type DataTableLayoutDesktopProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> = {
  table: ReactTable<TFeatures, TData>;
  className?: string;
  isRowSelected?: (row: Row<TFeatures, TData>) => boolean;
};

function DataTableLayoutDesktop<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  table,
  className,
  isRowSelected,
}: DataTableLayoutDesktopProps<TFeatures, TData>) {
  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card", className)}>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="bg-muted/40 hover:bg-muted/40">
              {group.headers.map((header) => (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  className="pl-4"
                >
                  {!header.isPlaceholder && (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={isRowSelected?.(row) ? "selected" : undefined}
              className="h-16 data-[state=selected]:bg-primary/5"
            >
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id} className="pl-4">
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default DataTableLayoutDesktop;
