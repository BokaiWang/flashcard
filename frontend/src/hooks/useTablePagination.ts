import type { ListPaginationProps } from "@/components/common/ListPagination";
import type {
  RowData,
  TableFeatures,
  TableState_RowPagination,
  Table_RowPagination,
} from "@tanstack/react-table";
import { useEffect } from "react";

type PaginatedTable<TRow> = Pick<
  Table_RowPagination<TableFeatures, RowData>,
  "getPageCount" | "getRowCount" | "setPageIndex"
> & {
  state: TableState_RowPagination;
  getRowModel: () => { rows: TRow[] };
};

const useTablePagination = <TRow>(
  table: PaginatedTable<TRow>,
  itemLabel: string,
) => {
  const { pageIndex, pageSize } = table.state.pagination;
  const totalPages = Math.max(1, table.getPageCount());
  const visibleRows = table.getRowModel().rows;
  const pageOffset = pageIndex === 0 ? 0 : pageIndex * pageSize;

  useEffect(() => {
    if (pageIndex >= totalPages) table.setPageIndex(totalPages - 1);
  }, [pageIndex, table, totalPages]);

  const pagination: ListPaginationProps = {
    currentPage: pageIndex + 1,
    totalPages,
    rangeStart: visibleRows.length ? pageOffset + 1 : 0,
    rangeEnd: visibleRows.length ? pageOffset + visibleRows.length : 0,
    totalItems: table.getRowCount(),
    itemLabel,
    onPageChange: (page) => table.setPageIndex(page - 1),
  };

  return {
    visibleRows,
    pagination,
    resetToFirstPage: () => table.setPageIndex(0),
  };
};

export default useTablePagination;
