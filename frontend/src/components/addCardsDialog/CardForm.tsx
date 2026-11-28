import InputComponent from "@/components/common/InputComponent";
import SelectComponent from "@/components/common/SelectComponent";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import {
  flashcardSchema,
  type FlashcardSchema,
} from "@/schemas/flashcard.schema";
import type { Option } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";

export const CREATE_CARD_FORM_ID = "create-and-add-card-form";

const WORD_TYPE_OPTIONS: Option[] = [
  { label: "名詞", value: "名詞" },
  { label: "動詞(一類・自動詞)", value: "動詞(一類・自動詞)" },
  { label: "動詞(一類・他動詞)", value: "動詞(一類・他動詞)" },
  { label: "動詞(二類・自動詞)", value: "動詞(二類・自動詞)" },
  { label: "動詞(二類・他動詞)", value: "動詞(二類・他動詞)" },
  { label: "動詞(三類・自動詞)", value: "動詞(三類・自動詞)" },
  { label: "動詞(三類・他動詞)", value: "動詞(三類・他動詞)" },
  { label: "い形容詞", value: "い形容詞" },
  { label: "な形容詞", value: "な形容詞" },
  { label: "副詞", value: "副詞" },
];

const inputClassName =
  "h-11 rounded-xl border-primary/25 bg-card px-4 text-base shadow-sm placeholder:text-muted-foreground/80 focus-visible:border-primary/60 focus-visible:ring-primary/15";

interface CardFormProps {
  formId?: string;
  defaultValues?: FlashcardSchema;
  onSubmit: (flashcard: FlashcardSchema) => void;
}

const CardForm = ({
  formId = CREATE_CARD_FORM_ID,
  defaultValues,
  onSubmit,
}: CardFormProps) => {
  const { control, handleSubmit } = useForm<FlashcardSchema>({
    resolver: zodResolver(flashcardSchema),
    mode: "onSubmit",
    defaultValues: defaultValues ?? {
      word: "",
      pronunciation: "",
      meaning: "",
      wordType: "",
      pitchAccent: Number.NaN,
      example: "",
      cloze: "",
    },
  });

  const initialWordType = defaultValues?.wordType;
  const wordTypeOptions =
    initialWordType &&
    !WORD_TYPE_OPTIONS.some(({ value }) => value === initialWordType)
      ? [
          { label: initialWordType, value: initialWordType },
          ...WORD_TYPE_OPTIONS,
        ]
      : WORD_TYPE_OPTIONS;

  const submitCard: SubmitHandler<FlashcardSchema> = (flashcard) =>
    onSubmit(flashcard);

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(submitCard)}
      className="grid gap-x-10 gap-y-4 md:grid-cols-2"
      noValidate
    >
      <Controller
        control={control}
        name="word"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <InputComponent
              {...field}
              name={`${formId}-word`}
              label="Word"
              placeholder="e.g., 食べる"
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
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <InputComponent
              {...field}
              name={`${formId}-pronunciation`}
              label="Pronunciation"
              placeholder="e.g., たべる"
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
              name={`${formId}-meaning`}
              label="Meaning"
              placeholder="e.g., 吃；進食 / to eat"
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
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <FieldLabel htmlFor={`${formId}-word-type`}>
              Word Type <span className="text-destructive">*</span>
            </FieldLabel>
            <SelectComponent
              name={`${formId}-word-type`}
              placeholder="Select word type"
              options={wordTypeOptions}
              value={field.value}
              onSelect={field.onChange}
              className={`${inputClassName} h-11! text-base`}
            />
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        control={control}
        name="pitchAccent"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <InputComponent
              {...field}
              value={Number.isNaN(field.value) ? "" : field.value}
              onChange={(event) =>
                field.onChange(
                  event.target.value === ""
                    ? Number.NaN
                    : event.target.valueAsNumber,
                )
              }
              name={`${formId}-pitch-accent`}
              label="Pitch Accent"
              type="number"
              min={0}
              placeholder="e.g., 2"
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
            <FieldLabel htmlFor={`${formId}-example`}>
              Example Sentence <span className="text-destructive">*</span>
            </FieldLabel>
            <Textarea
              {...field}
              id={`${formId}-example`}
              rows={3}
              required
              placeholder="e.g., ご飯を食べる。"
              aria-invalid={fieldState.invalid}
              className="min-h-24 w-full resize-y rounded-xl border border-primary/25 bg-card px-4 py-3 text-base shadow-sm outline-none placeholder:text-muted-foreground/80 focus-visible:border-primary/60 focus-visible:ring-3 focus-visible:ring-primary/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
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
              name={`${formId}-cloze`}
              label="Cloze"
              placeholder="e.g., ____ を食べる。"
              className={inputClassName}
              required
              ariaInvalid={fieldState.invalid}
            />
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />
    </form>
  );
};

export default CardForm;
