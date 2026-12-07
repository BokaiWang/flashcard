import type { DeckType } from "@/types";
import {
  columnFilteringFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  tableFeatures,
  type ColumnDef,
} from "@tanstack/react-table";
import { format } from "date-fns";
import ListCheckbox from "@/components/common/ListCheckbox";
import { Link } from "react-router";
import { routes } from "@/routes.constants";
import SourceBadge from "@/components/common/SourceBadge";

export const DECKS_PER_PAGE = 10;
export const emptyDecks: DeckType[] = [];

export const features = tableFeatures({
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
});

export const columns: ColumnDef<typeof features, DeckType>[] = [
  {
    id: "select",
    header: ({ table }) => {
      const allSelected = table.getIsAllPageRowsSelected();
      return (
        <ListCheckbox
          checked={allSelected}
          indeterminate={!allSelected && table.getIsSomePageRowsSelected()}
          onChange={() => table.toggleAllPageRowsSelected()}
          label="Select all visible decks"
        />
      );
    },
    cell: ({ row }) => (
      <ListCheckbox
        checked={row.getIsSelected()}
        onChange={() => row.toggleSelected()}
        label={`Select ${row.original.name}`}
      />
    ),
  },
  {
    accessorKey: "name",
    header: "Deck name",
    filterFn: (row, _columnId, value: string) =>
      row.original.name.toLowerCase().includes(value.trim().toLowerCase()),
    cell: ({ row }) => (
      <Link
        to={`${routes.decksPage}/${row.id}`}
        className="font-semibold text-primary underline-offset-4 hover:underline"
      >
        {row.original.name}
      </Link>
    ),
  },
  {
    id: "source",
    header: "Source",
    cell: ({ row }) => (
      <SourceBadge source={row.original.ownerId ? "My Deck" : "System"} />
    ),
  },
  {
    accessorKey: "flashcardCount",
    header: "Flashcards",
    cell: ({ row }) => row.original.flashcardCount.toLocaleString(),
  },
  {
    accessorKey: "updatedAt",
    header: "Last updated",
    cell: ({ row }) =>
      row.original.ownerId && row.original.updatedAt
        ? format(new Date(row.original.updatedAt), "MMM d, yyyy")
        : "—",
  },
];
