import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface CardDetailsActionsProps {
  cardId: string;
  formId: string;
  isEditing: boolean;
  onCancel: () => void;
  onDelete: (cardId: string) => void;
  onEdit: () => void;
}

const CardDetailsActions = ({
  cardId,
  formId,
  isEditing,
  onCancel,
  onDelete,
  onEdit,
}: CardDetailsActionsProps) =>
  isEditing ? (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        className="h-10 min-w-32 rounded-xl md:ml-auto"
      >
        Cancel
      </Button>
      <Button
        type="submit"
        form={formId}
        className="h-10 min-w-32 rounded-xl"
      >
        Save
      </Button>
    </>
  ) : (
    <>
      <Button
        type="button"
        variant="destructive"
        onClick={() => onDelete(cardId)}
        className="h-10 min-w-28 rounded-xl border border-destructive/30 md:mr-auto"
      >
        <Trash2 /> Delete
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={onEdit}
        className="h-10 min-w-28 rounded-xl"
      >
        <Pencil /> Edit
      </Button>
    </>
  );

export default CardDetailsActions;
