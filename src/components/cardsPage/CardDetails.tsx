import InputComponent from "@/components/common/InputComponent";
import SelectComponent from "@/components/common/SelectComponent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useIsMobile } from "@/hooks/use-mobile";
import { flashcardSchema, type FlashcardSchema } from "@/schemas/flashcard.schema";
import type { CardListItem, Option } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import SourceBadge from "./SourceBadge";

const CARD_DETAILS_FORM_ID = "card-details-edit-form";

const WORD_TYPE_OPTIONS: Option[] = [
  { title: "名詞", value: "名詞" },
  { title: "動詞（五段）", value: "動詞（五段）" },
  { title: "動詞（一段）", value: "動詞（一段）" },
  { title: "形容詞（い）", value: "形容詞（い）" },
  { title: "形容詞（な）", value: "形容詞（な）" },
  { title: "副詞", value: "副詞" },
];

const inputClassName =
  "h-10 rounded-xl border-primary/30 bg-card px-4 text-base shadow-sm placeholder:text-muted-foreground/80 focus-visible:border-primary/60 focus-visible:ring-primary/15";

interface CardDetailsProps {
  card: CardListItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (cardId: string, flashcard: FlashcardSchema) => void;
  onDelete: (cardId: string) => void;
}

const toFormValues = (card: CardListItem): FlashcardSchema => ({
  word: card.word,
  pronunciation: card.pronunciation,
  meaning: card.meaning,
  wordType: card.wordType,
  pitchAccent: card.pitchAccent,
  example: card.example,
  cloze: card.cloze,
});

const CardDetails = ({
  card,
  open,
  onOpenChange,
  onSave,
  onDelete,
}: CardDetailsProps) => {
  const isMobile = useIsMobile();
  const [isEditing, setIsEditing] = useState(false);
  const { control, handleSubmit, reset } = useForm<FlashcardSchema>({
    resolver: zodResolver(flashcardSchema),
    mode: "onSubmit",
    defaultValues: toFormValues(card),
  });

  const wordTypeOptions = useMemo(() => {
    if (WORD_TYPE_OPTIONS.some(({ value }) => value === card.wordType)) {
      return WORD_TYPE_OPTIONS;
    }
    return [{ title: card.wordType, value: card.wordType }, ...WORD_TYPE_OPTIONS];
  }, [card.wordType]);

  const handleDialogChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      reset(toFormValues(card));
      setIsEditing(false);
    }
    onOpenChange(nextOpen);
  };

  const cancelEditing = () => {
    reset(toFormValues(card));
    setIsEditing(false);
  };

  const submitChanges: SubmitHandler<FlashcardSchema> = (flashcard) => {
    onSave(card.id, flashcard);
    setIsEditing(false);
  };

  const body = (
    <div className="min-h-0 flex-1 overflow-y-auto p-3 md:p-6">
          {isEditing ? (
            <form
              id={CARD_DETAILS_FORM_ID}
              onSubmit={handleSubmit(submitChanges)}
              className="grid gap-x-8 gap-y-3 md:grid-cols-2"
              noValidate
            >
              <Controller
                control={control}
                name="word"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-start-1 md:row-start-1"
                  >
                    <InputComponent
                      {...field}
                      name="card-details-word"
                      label="Word"
                      className={inputClassName}
                      required
                      ariaInvalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="pronunciation"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-start-1 md:row-start-2"
                  >
                    <InputComponent
                      {...field}
                      name="card-details-pronunciation"
                      label="Pronunciation"
                      className={inputClassName}
                      required
                      ariaInvalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="wordType"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-start-2 md:row-start-1"
                  >
                    <FieldLabel htmlFor="card-details-word-type">
                      Word Type <span className="text-destructive">*</span>
                    </FieldLabel>
                    <SelectComponent
                      name="card-details-word-type"
                      options={wordTypeOptions}
                      value={field.value}
                      onSelect={field.onChange}
                      className={`${inputClassName} h-10! text-base`}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="pitchAccent"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-start-2 md:row-start-2"
                  >
                    <InputComponent
                      {...field}
                      onChange={(event) =>
                        field.onChange(event.target.valueAsNumber)
                      }
                      name="card-details-pitch-accent"
                      label="Pitch Accent"
                      type="number"
                      min={0}
                      className={inputClassName}
                      required
                      ariaInvalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="meaning"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-span-2"
                  >
                    <InputComponent
                      {...field}
                      name="card-details-meaning"
                      label="Meaning"
                      className={inputClassName}
                      required
                      ariaInvalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="example"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-span-2"
                  >
                    <FieldLabel htmlFor="card-details-example">
                      Example Sentence <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Textarea
                      {...field}
                      id="card-details-example"
                      rows={2}
                      required
                      aria-invalid={fieldState.invalid}
                      className="min-h-20 w-full resize-y rounded-xl border border-primary/30 bg-card px-4 py-3 text-base shadow-sm outline-none focus-visible:border-primary/60 focus-visible:ring-3 focus-visible:ring-primary/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="cloze"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 md:col-span-2"
                  >
                    <InputComponent
                      {...field}
                      name="card-details-cloze"
                      label="Cloze"
                      className={inputClassName}
                      required
                      ariaInvalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </form>
          ) : (
            <div className="grid gap-3">
              <div className="flex flex-col gap-3 rounded-xl border border-primary/15 bg-card p-3 shadow-sm md:flex-row md:items-center md:justify-between md:gap-4 md:px-5 md:py-4">
                <div>
                  <p className="text-3xl font-bold tracking-tight md:text-4xl">
                    {card.word}
                  </p>
                  <p className="mt-1 text-base font-medium text-muted-foreground">
                    {card.pronunciation}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 md:max-w-52 md:justify-end">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary"
                  >
                    {card.wordType}
                  </Badge>
                  <Badge variant="outline">
                    Pitch Accent: {card.pitchAccent}
                  </Badge>
                </div>
              </div>

              {[
                ["Meaning", card.meaning],
                ["Example Sentence", card.example],
                ["Cloze", card.cloze],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 rounded-xl border border-primary/15 bg-card px-4 py-3 shadow-sm md:grid-cols-[9rem_1fr] md:gap-3 md:px-5"
                >
                  <p className="font-semibold">{label}</p>
                  <p className="font-medium">{value}</p>
                </div>
              ))}
            </div>
          )}
    </div>
  );

  const actions = card.source === "My Card" && (
    <>
      {isEditing ? (
        <>
          <Button
            type="button"
            variant="outline"
            onClick={cancelEditing}
            className="h-10 min-w-32 rounded-xl md:ml-auto"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={CARD_DETAILS_FORM_ID}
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
            onClick={() => onDelete(card.id)}
            className="h-10 min-w-28 rounded-xl border border-destructive/30 md:mr-auto"
          >
            <Trash2 /> Delete
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsEditing(true)}
            className="h-10 min-w-28 rounded-xl"
          >
            <Pencil /> Edit
          </Button>
        </>
      )}
    </>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={handleDialogChange}>
        <SheetContent
          side="bottom"
          className="max-h-[calc(100dvh-0.5rem)] gap-0 overflow-hidden rounded-t-2xl p-0 data-[side=bottom]:h-[calc(100dvh-0.5rem)]"
        >
          <SheetHeader className="flex-row items-center gap-2 border-b px-4 py-4 pr-12 text-left">
            <SheetTitle className="text-lg font-semibold">
              Card Details
            </SheetTitle>
            <SourceBadge source={card.source} />
          </SheetHeader>
          {body}
          {actions && (
            <SheetFooter className="mt-0 grid grid-cols-2 gap-3 border-t bg-background p-3">
              {actions}
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl p-0">
        <DialogHeader className="flex-row items-center gap-3 border-b px-7 py-5 pr-14 text-left">
          <DialogTitle className="text-2xl">Card Details</DialogTitle>
          <SourceBadge source={card.source} />
        </DialogHeader>
        {body}
        {actions && (
          <DialogFooter className="flex gap-3 border-t bg-background px-6 py-4">
            {actions}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CardDetails;
