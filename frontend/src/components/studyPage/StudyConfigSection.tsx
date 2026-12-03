import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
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
import {
  StudyModes,
  WordOptions,
  type FormValues,
} from "@/data/studyPage.constants";
import { studyModeRequiresAccount } from "@/data/studyPage.helpers";
import { Controller, type UseFormReturn } from "react-hook-form";
import { Mode } from "@/types";
import { routes } from "@/routes.constants";
import { Link } from "react-router";

interface Props {
  form: UseFormReturn<FormValues>;
  hasAccount: boolean;
  isCheckingAccount: boolean;
}

const StudyConfigSection = ({ form, hasAccount, isCheckingAccount }: Props) => {
  const { control, watch } = form;
  const mode = watch("mode");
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
            <header id="study-mode-label" className="font-semibold">
              Study mode
            </header>
            <p id="study-mode-help" className="text-sm text-muted-foreground">
              {hasAccount ? (
                "Select how you want to study."
              ) : isCheckingAccount ? (
                "Checking account status…"
              ) : (
                <>
                  <Link
                    to={routes.signInPage}
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    Sign in
                  </Link>{" "}
                  to use study modes that rely on your saved progress.
                </>
              )}
            </p>
          </div>
          <div>
            <Controller
              control={control}
              name="mode"
              render={({ field, fieldState }) => (
                <>
                  <RadioGroup
                    aria-labelledby="study-mode-label"
                    aria-describedby="study-mode-help"
                    aria-errormessage={fieldState.invalid ? "study-mode-error" : undefined}
                    aria-invalid={fieldState.invalid}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    {StudyModes.map(({ key, title, description, value }) => {
                      const disabled =
                        !hasAccount && studyModeRequiresAccount(value);
                      const option = (
                        <FieldLabel
                          key={key}
                          htmlFor={key}
                          className={
                            disabled
                              ? "pointer-events-none text-muted-foreground"
                              : undefined
                          }
                        >
                          <Field
                            orientation="horizontal"
                            className="items-center! justify-center"
                            data-disabled={disabled ? true : undefined}
                          >
                            <RadioGroupItem
                              value={value}
                              id={key}
                              disabled={disabled}
                            />
                            <FieldContent>
                              <FieldTitle>{title}</FieldTitle>
                            <FieldDescription>{description}</FieldDescription>
                            </FieldContent>
                          </Field>
                        </FieldLabel>
                      );

                      if (!disabled) return option;

                      return (
                        <Tooltip key={key}>
                          <TooltipTrigger
                            render={<div />}
                            role="group"
                            aria-label={`${title} unavailable`}
                            tabIndex={0}
                            delay={300}
                            className="cursor-not-allowed rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            {option}
                          </TooltipTrigger>
                          <TooltipContent>
                            {isCheckingAccount
                              ? "Checking account status…"
                              : "Sign in to use your saved study progress."}
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </RadioGroup>
                  {fieldState.invalid && (
                    <FieldError
                      id="study-mode-error"
                      errors={[fieldState.error]}
                    />
                  )}
                </>
              )}
            />
          </div>
          {hasAccount && (mode === Mode.REVIEW || mode === Mode.MIXED) && (
            <>
              <Separator className="my-1" />
              <section
                aria-labelledby="study-advanced-options"
                className="grid gap-3"
              >
                <h3 id="study-advanced-options" className="font-semibold">
                  Advanced options
                </h3>
                {mode === Mode.REVIEW ? (
                  <Controller
                    control={control}
                    name="dueOnly"
                    render={({ field }) => (
                      <FieldLabel
                        htmlFor="due-only"
                        className="w-full cursor-pointer"
                      >
                        <Field
                          orientation="horizontal"
                          className="min-h-11 items-center"
                        >
                          <Switch
                            id="due-only"
                            name={field.name}
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            onBlur={field.onBlur}
                            aria-labelledby="due-only-label"
                            aria-describedby="due-only-description"
                          />
                          <FieldContent>
                            <FieldTitle id="due-only-label">Due cards only</FieldTitle>
                            <FieldDescription id="due-only-description">
                              Include only cards whose scheduled review is due.
                            </FieldDescription>
                          </FieldContent>
                        </Field>
                      </FieldLabel>
                    )}
                  />
                ) : (
                  <div className="rounded-lg border p-3">
                    <Controller
                      control={control}
                      name="ratio"
                      render={({ field, fieldState }) => {
                        const percentageReviewed = watch("ratio") ?? 0;
                        return (
                          <Field>
                            <FieldLabel>New vs. reviewed ratio</FieldLabel>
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
            </>
          )}
        </section>
      </CardContent>
    </Card>
  );
};

export default StudyConfigSection;
