import InputComponent from "@/components/common/InputComponent";
import SelectComponent from "@/components/common/SelectComponent";
import { Badge } from "@/components/ui/badge";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import type { FlashcardSchema } from "@/schemas/flashcard.schema";
import type { CardListItem, Option } from "@/types";
import { useMemo } from "react";
import {
  Controller,
  type Control,
  type SubmitHandler,
  type UseFormHandleSubmit,
} from "react-hook-form";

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

interface CardDetailsBodyProps {
  card: CardListItem;
  control: Control<FlashcardSchema>;
  formId: string;
  handleSubmit: UseFormHandleSubmit<FlashcardSchema>;
  isEditing: boolean;
  onSubmit: SubmitHandler<FlashcardSchema>;
}

const CardDetailsBody = ({
  card,
  control,
  formId,
  handleSubmit,
  isEditing,
  onSubmit,
}: CardDetailsBodyProps) => {
  const wordTypeOptions = useMemo(() => {
    if (WORD_TYPE_OPTIONS.some(({ value }) => value === card.wordType)) {
      return WORD_TYPE_OPTIONS;
    }
    return [
      { title: card.wordType, value: card.wordType },
      ...WORD_TYPE_OPTIONS,
    ];
  }, [card.wordType]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3 md:p-6">
      {isEditing ? (
        <form
          id={formId}
          onSubmit={handleSubmit(onSubmit)}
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
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {card.wordType}
              </Badge>
              <Badge variant="outline">Pitch Accent: {card.pitchAccent}</Badge>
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
};

export default CardDetailsBody;
