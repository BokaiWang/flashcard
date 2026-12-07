import { useIsMobile } from "@/hooks/use-mobile";
import type { RowData, TableFeatures } from "@tanstack/react-table";
import DataTableLayoutDesktop, {
  type DataTableLayoutDesktopProps,
} from "./DataTableLayoutDesktop";
import DataTableLayoutMobile, {
  type DataTableLayoutMobileProps,
} from "./DataTableLayoutMobile";
import ListPagination, { type ListPaginationProps } from "./ListPagination";

type DataTableProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TMobileRow,
> = {
  desktop: DataTableLayoutDesktopProps<TFeatures, TData>;
  mobile: DataTableLayoutMobileProps<TMobileRow>;
  pagination?: ListPaginationProps;
};

function DataTable<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TMobileRow,
>({
  desktop,
  mobile,
  pagination,
}: DataTableProps<TFeatures, TData, TMobileRow>) {
  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? (
        <DataTableLayoutMobile {...mobile} />
      ) : (
        <DataTableLayoutDesktop {...desktop} />
      )}
      {pagination && <ListPagination {...pagination} />}
    </>
  );
}

export default DataTable;
