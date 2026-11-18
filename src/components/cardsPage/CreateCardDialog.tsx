import InputComponent from "@/components/common/InputComponent";
import SelectComponent from "@/components/common/SelectComponent";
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
import { Field, FieldError } from "@/components/ui/field";
import {
  flashcardSchema,
  type FlashcardSchema,
} from "@/schemas/flashcard.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";

const WORD_TYPE_OPTIONS = [
  { title: "名詞", value: "名詞" },
  { title: "動詞（五段）", value: "動詞（五段）" },
  { title: "動詞（一段）", value: "動詞（一段）" },
  { title: "形容詞（い）", value: "形容詞（い）" },
  { title: "形容詞（な）", value: "形容詞（な）" },
  { title: "副詞", value: "副詞" },
];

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
  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<FlashcardSchema>({
    resolver: zodResolver(flashcardSchema),
    mode: "onChange",
    defaultValues: {
      word: "",
      pronunciation: "",
      meaning: "",
      wordType: "名詞",
      pitchAccent: 0,
      example: "",
      cloze: "",
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) reset();
  };

  const submitCard: SubmitHandler<FlashcardSchema> = (flashcard) => {
    onSubmit(flashcard);
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <form onSubmit={handleSubmit(submitCard)} className="grid gap-5">
          <DialogHeader>
            <DialogTitle>Add a card</DialogTitle>
            <DialogDescription>
              Add a personal flashcard. It will stay in this page until the
              backend is connected.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <Controller
              control={control}
              name="word"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <InputComponent
                    {...field}
                    label="Word"
                    placeholder="食べる"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={control}
              name="pronunciation"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <InputComponent
                    {...field}
                    label="Pronunciation"
                    placeholder="たべる"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={control}
              name="meaning"
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="sm:col-span-2"
                >
                  <InputComponent
                    {...field}
                    label="Meaning"
                    placeholder="to eat"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={control}
              name="wordType"
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="sm:col-span-2"
                >
                  <SelectComponent
                    name="card-word-type"
                    label="Word type"
                    placeholder="Select a word type"
                    options={WORD_TYPE_OPTIONS}
                    value={field.value}
                    onSelect={field.onChange}
                    className="h-9! text-sm"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button type="submit" disabled={!isValid}>
              Add Card
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCardDialog;
