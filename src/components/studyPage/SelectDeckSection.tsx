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

const SelectDeckSection = () => {
  const { data: user, isFetching: isFetchingCurrentUser } = useCurrentUser();
  const { data: userDecks, isFetching: isFetchingUserDecks } = useDecks(
    user?.id as string,
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">1 Select a deck</CardTitle>
        <CardDescription>
          Choose a deck to customize your session
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        {isFetchingCurrentUser || isFetchingUserDecks ? (
          <Spinner />
        ) : (
          <>
            <InputComponent placeholder="Search decks..." />
            <ScrollArea className={"h-36"}>
              {/* TODO: Turn this to radio group */}
              <div className="grid gap-3 grid-cols-1 md:grid-cols-3">
                {userDecks?.map(
                  ({ name, id, flashcardCount, masteredCount }) => {
                    return (
                      <div key={id} className="border p-4 rounded-md">
                        <header className="font-semibold text-xl">
                          {name}
                        </header>
                        <Progress className={"flex justify-between"} value={56}>
                          <div>
                            <span className="mr-10 text-muted-foreground">
                              {masteredCount} / {flashcardCount} mastered
                            </span>
                            <ProgressValue />
                          </div>
                        </Progress>
                      </div>
                    );
                  },
                )}
              </div>
            </ScrollArea>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SelectDeckSection;
