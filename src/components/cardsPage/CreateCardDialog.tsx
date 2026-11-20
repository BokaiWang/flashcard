import CreateNewCardForm from "@/components/addCardsDialog/CreateNewCardForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";

const CREATE_CARD_DIALOG_FORM_ID = "create-card-dialog-form";

interface CreateCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (flashcard: FlashcardSchema) => void;
}

const CreateCardDialog = ({
  open,
  onOpenChange,
  onSubmit,
}: CreateCardDialogProps) => {
  const submitCard = (flashcard: FlashcardSchema) => {
    onSubmit(flashcard);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-4xl grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl p-0 md:max-h-[calc(100dvh-2rem)] md:w-[calc(100%-2rem)]">
        <DialogHeader className="border-b px-5 py-5 pr-14 md:px-7">
          <DialogTitle className="text-xl md:text-2xl">Add a card</DialogTitle>
          <DialogDescription>
            Add a personal flashcard. It will stay on this page until the
            backend is connected.
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto p-4 md:p-6">
          <CreateNewCardForm
            formId={CREATE_CARD_DIALOG_FORM_ID}
            onSubmit={submitCard}
          />
        </div>

        <DialogFooter className="grid grid-cols-2 gap-3 border-t bg-background p-4 md:flex md:px-6">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="h-11 min-w-36 rounded-xl"
              />
            }
          >
            Cancel
          </DialogClose>
          <Button
            type="submit"
            form={CREATE_CARD_DIALOG_FORM_ID}
            className="h-11 min-w-40 rounded-xl"
          >
            Add Card
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCardDialog;
