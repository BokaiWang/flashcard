import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import InputComponent from "../common/InputComponent";
import { Slider } from "../ui/slider";

const StudyConfigSection = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">
          2 Configure study session
        </CardTitle>
        <CardDescription>
          Choose a deck to customize your session
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        <section className="flex flex-col gap-3 border rounded-md p-4">
          <div>
            <header className="font-semibold">Number of cards</header>
            <p className="text-muted-foreground">
              Choose how many cards to study
            </p>
          </div>
          <div>
            <ToggleGroup variant={"outline"}>
              <ToggleGroupItem value="10">10</ToggleGroupItem>
              <ToggleGroupItem value="20">20</ToggleGroupItem>
              <ToggleGroupItem value="50">50</ToggleGroupItem>
              <ToggleGroupItem value="100">100</ToggleGroupItem>
              <ToggleGroupItem value="custom">Custom</ToggleGroupItem>
            </ToggleGroup>
            <InputComponent label="Custom" />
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
            <RadioGroup defaultValue="option-one">
              <FieldLabel htmlFor="new">
                <Field
                  orientation="horizontal"
                  className="items-center! justify-center"
                >
                  <RadioGroupItem value="new" id="new" />
                  <FieldContent>
                    <FieldTitle>New words only</FieldTitle>
                    <FieldDescription>
                      Discover vocabulary you haven't studied
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="review">
                <Field
                  orientation="horizontal"
                  className="items-center! justify-center"
                >
                  <RadioGroupItem value="review" id="review" />
                  <FieldContent>
                    <FieldTitle>Review only</FieldTitle>
                    <FieldDescription>
                      Focus on previously studied words
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="mixed">
                <Field
                  orientation="horizontal"
                  className="items-center! justify-center"
                >
                  <RadioGroupItem value="mixed" id="mixed" />
                  <FieldContent>
                    <FieldTitle>Mixed practice</FieldTitle>
                    <FieldDescription>
                      New vocabulary and previously studied words
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="test">
                <Field
                  orientation="horizontal"
                  className="items-center! justify-center"
                >
                  <RadioGroupItem value="test" id="test" />
                  <FieldContent>
                    <FieldTitle>Test</FieldTitle>
                    <FieldDescription>Multiple-choice</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </RadioGroup>
          </div>
          <div className="border rounded-lg p-3">
            <div className="flex flex-col justify-between gap-1">
              <Label htmlFor="slider-demo-temperature">
                New vs. reviewed ratio (for mixed practice)
              </Label>
              <p className="text-muted-foreground">
                Adjust the ratio of new and previously studied words
              </p>
            </div>
            <Slider defaultValue={[75]} max={100} step={5} />
            <div className="flex justify-between">
              <span className="text-sm">30%</span>
              <span className="text-sm">70%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">New</span>
              <span className="text-sm text-muted-foreground">Reviewed</span>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
};

export default StudyConfigSection;
