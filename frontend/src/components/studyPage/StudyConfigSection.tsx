import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import InputComponent from "../common/InputComponent";
import { Slider } from "../ui/slider";
import { StudyModes, WordOptions } from "@/data/studyPage.constants";
import { Controller, type UseFormReturn } from "react-hook-form";
import { Mode } from "@/types";
import type { FormValues } from "@/pages/StudyPage";

interface Props {
  form: UseFormReturn<FormValues>;
}

const StudyConfigSection = ({ form }: Props) => {
  const { control, watch } = form;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-semibold">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-md font-semibold text-white">
            2
          </span>
          <span className="text-2xl font-semibold">
            Configure study session
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex">
        <section className="flex flex-col gap-3 border rounded-md p-4">
          <div>
            <Controller
              control={control}
              name="cardCount"
              render={({ field, fieldState }) => {
                const onCardCountChange = (values: string[]) => {
                  field.onChange(Number(values?.[0] ?? ""));
                };

                return (
                  <Field>
                    <FieldLabel>
                      <div>
                        <header className="font-semibold">
                          Number of cards
                        </header>
                        <p className="text-muted-foreground">
                          Choose how many cards to study
                        </p>
                      </div>
                    </FieldLabel>
                    <div className="mt-2">
                      <InputComponent
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        label="Custom"
                        type="number"
                        min={1}
                      />
                    </div>
                    <div>
                      <p className="text-sm">Quick select</p>
                      <ToggleGroup
                        variant={"outline"}
                        onValueChange={onCardCountChange}
                        value={[watch("cardCount").toString()]}
                      >
                        {WordOptions.map(({ key, label, value }) => (
                          <ToggleGroupItem key={key} value={value}>
                            {label}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    </div>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                );
              }}
            />
          </div>
        </section>
        <section className="flex flex-col gap-3 border rounded-md p-4">
          <div>
            <header className="font-semibold">Study mode</header>
            <p className="text-muted-foreground">
              Select how you want to study
            </p>
          </div>
          <div>
            <Controller
              control={control}
              name="mode"
              render={({ field, fieldState }) => {
                return (
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={Mode.NEW}
                  >
                    {StudyModes.map(({ key, title, description, value }) => (
                      <FieldLabel key={key} htmlFor={key}>
                        <Field
                          orientation="horizontal"
                          className="items-center! justify-center"
                        >
                          <RadioGroupItem value={value} id={key} />
                          <FieldContent>
                            <FieldTitle>{title}</FieldTitle>
                            <FieldDescription>{description}</FieldDescription>
                          </FieldContent>
                        </Field>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </FieldLabel>
                    ))}
                  </RadioGroup>
                );
              }}
            />
          </div>
          {watch("mode") === Mode.MIXED && (
            <div className="border rounded-lg p-3">
              <Controller
                control={control}
                name="ratio"
                render={({ field, fieldState }) => {
                  const percentageReviewed = watch("ratio") ?? 0;
                  return (
                    <Field>
                      <FieldLabel>
                        New vs. reviewed ratio (for mixed practice)
                      </FieldLabel>
                      <FieldDescription>
                        Adjust the ratio of new and previously studied words
                      </FieldDescription>
                      <Slider
                        onValueChange={field.onChange}
                        value={field.value}
                        max={100}
                        step={5}
                      />
                      <div className="flex justify-between">
                        <span className="text-sm">
                          {100 - percentageReviewed}%
                        </span>
                        <span className="text-sm">{percentageReviewed}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">
                          New
                        </span>
                        <span className="text-sm text-muted-foreground">
                          Reviewed
                        </span>
                      </div>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              />
            </div>
          )}
        </section>
      </CardContent>
    </Card>
  );
};

export default StudyConfigSection;
