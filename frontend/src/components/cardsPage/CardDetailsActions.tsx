import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { Fragment } from "react";

interface CardDetailsActionsProps {
  cardId: string;
  formId: string;
  isEditing: boolean;
  isPending: boolean;
  onCancel: () => void;
  onDelete: (cardId: string) => void;
  onEdit: () => void;
}

const CardDetailsActions = ({
  cardId,
  formId,
  isEditing,
  isPending,
  onCancel,
  onDelete,
  onEdit,
}: CardDetailsActionsProps) =>
  isEditing ? (
    <Fragment key="editing">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={isPending}
        className="h-10 min-w-32 rounded-xl md:ml-auto"
      >
        Cancel
      </Button>
      <Button
        key="save"
        type="submit"
        form={formId}
        disabled={isPending}
        className="h-10 min-w-32 rounded-xl"
      >
        {isPending ? "Saving…" : "Save"}
      </Button>
    </Fragment>
  ) : (
    <Fragment key="viewing">
      <Button
        type="button"
        variant="destructive"
        onClick={() => onDelete(cardId)}
        disabled={isPending}
        className="h-10 min-w-28 rounded-xl border border-destructive/30 md:mr-auto"
      >
        <Trash2 /> {isPending ? "Deleting…" : "Delete"}
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={onEdit}
        disabled={isPending}
        className="h-10 min-w-28 rounded-xl"
      >
        <Pencil /> Edit
      </Button>
    </Fragment>
  );

export default CardDetailsActions;
