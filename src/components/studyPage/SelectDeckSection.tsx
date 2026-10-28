import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import InputComponent from "../common/InputComponent";
import { ScrollArea } from "../ui/scroll-area";
import { Progress, ProgressValue } from "../ui/progress";
import { Spinner } from "../ui/spinner";
import useCurrentUser from "@/hooks/useCurrentUser";
import useDecks from "@/hooks/useDecks";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Field, FieldContent, FieldLabel, FieldTitle } from "../ui/field";

const SelectDeckSection = () => {
  const { data: user, isFetching: isFetchingCurrentUser } = useCurrentUser();
  const { data: userDecks, isFetching: isFetchingUserDecks } = useDecks(
    user?.id as string,
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-semibold">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-md font-semibold text-white">
            1
          </span>
          <span className="text-2xl font-semibold">Select a deck</span>
        </CardTitle>
        <CardDescription>
          Choose a deck to customize your session
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        {isFetchingCurrentUser || isFetchingUserDecks ? (
          <Spinner />
        ) : (
          <>
            <div className="pr-2">
              <InputComponent placeholder="Search decks..." />
            </div>
            <ScrollArea className={"h-36 pr-2"}>
              <RadioGroup className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
                {userDecks?.map(
                  ({ name, id, flashcardCount, masteredCount }) => {
                    const masteredPercentage =
                      flashcardCount > 0
                        ? (masteredCount / flashcardCount) * 100
                        : 0;
                    return (
                      <FieldLabel key={id} className="border rounded-md">
                        <Field
                          orientation="horizontal"
                          className="items-center! justify-center"
                        >
                          <RadioGroupItem value={id} id={id} />
                          <FieldContent>
                            <FieldTitle>{name}</FieldTitle>
                            <Progress
                              className={"flex justify-between"}
                              value={masteredPercentage}
                            >
                              <div>
                                <span className="mr-10 text-muted-foreground">
                                  {masteredCount} / {flashcardCount} mastered
                                </span>
                                <ProgressValue />
                              </div>
                            </Progress>
                          </FieldContent>
                        </Field>
                      </FieldLabel>
                    );
                  },
                )}
              </RadioGroup>
            </ScrollArea>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SelectDeckSection;
