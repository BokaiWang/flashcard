import { createFlashcard } from "@/apiServices/flashcard.apiServices";
import CardForm from "@/components/addCardsDialog/CardForm";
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
import { toast } from "@/components/ui/toast";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CREATE_CARD_DIALOG_FORM_ID = "create-card-dialog-form";

interface CreateCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

const CreateCardDialog = ({
  open,
  onOpenChange,
  onCreated,
}: CreateCardDialogProps) => {
  const queryClient = useQueryClient();
  const { mutate: createCard, isPending } = useMutation({
    mutationFn: createFlashcard,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["flashcardsData"] });
      onCreated();
      onOpenChange(false);
    },
    onError: () =>
      toast.add({
        type: "error",
        description: "Couldn't create the card. Please try again.",
      }),
  });

  const submitCard = (flashcard: FlashcardSchema) => {
    if (!isPending) createCard(flashcard);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-4xl grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl p-0 md:max-h-[calc(100dvh-2rem)] md:w-[calc(100%-2rem)]">
        <DialogHeader className="border-b px-5 py-5 pr-14 md:px-7">
          <DialogTitle className="text-xl md:text-2xl">Add a card</DialogTitle>
          <DialogDescription>
            Add a personal flashcard. It will stay on this page until the
            backend is connected.
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto p-4 md:p-6">
          <CardForm
            formId={CREATE_CARD_DIALOG_FORM_ID}
            onSubmit={submitCard}
          />
        </div>

        <DialogFooter className="grid grid-cols-2 gap-3 border-t bg-background p-4 md:flex md:px-6">
          <DialogClose
            render={
              <Button
                type="button"
                disabled={isPending}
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
            disabled={isPending}
            className="h-11 min-w-40 rounded-xl"
          >
            {isPending ? "Adding…" : "Add Card"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCardDialog;
