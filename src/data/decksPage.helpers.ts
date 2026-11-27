import type { BulkAction } from "@/types";
import { Copy, Trash2 } from "lucide-react";

export const getDeckListBulkActions = (
  params: Record<string, () => void>,
): BulkAction[] => {
  const actions: Omit<BulkAction, "onClick">[] = [
    {
      key: "cloneDecks",
      label: "Clone decks",
      icon: Copy,
    },
    {
      key: "deleteDecks",
      label: "Delete decks",
      variant: "destructive",
      icon: Trash2,
    },
  ];

  return actions.map((action) => ({ ...action, onClick: params[action.key] }));
};
