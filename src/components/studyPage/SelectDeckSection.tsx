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

const SelectDeckSection = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-semibold">1 Select a deck</CardTitle>
        <CardDescription>
          Choose a deck to customize your session
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        <InputComponent placeholder="Search decks..." />
        <ScrollArea className={"h-36"}>
          <div className="grid gap-3 grid-cols-1 md:grid-cols-3">
            <div className="border p-4 rounded-md">
              <header className="font-semibold text-xl">N5</header>
              <Progress className={"flex justify-between"} value={56}>
                <div>
                  <span className="mr-10 text-muted-foreground">
                    100/500 mastered
                  </span>
                  <ProgressValue />
                </div>
              </Progress>
            </div>
            <div className="border p-4 rounded-md">
              <header className="font-semibold text-xl">N5</header>
              <Progress className={"flex justify-between"} value={56}>
                <div>
                  <span className="mr-10 text-muted-foreground">
                    100/500 mastered
                  </span>
                  <ProgressValue />
                </div>
              </Progress>
            </div>
            <div className="border p-4 rounded-md">
              <header className="font-semibold text-xl">N5</header>
              <Progress className={"flex justify-between"} value={56}>
                <div>
                  <span className="mr-10 text-muted-foreground">
                    100/500 mastered
                  </span>
                  <ProgressValue />
                </div>
              </Progress>
            </div>
            <div className="border p-4 rounded-md">
              <header className="font-semibold text-xl">N5</header>
              <Progress className={"flex justify-between"} value={56}>
                <div>
                  <span className="mr-10 text-muted-foreground">
                    100/500 mastered
                  </span>
                  <ProgressValue />
                </div>
              </Progress>
            </div>
            <div className="border p-4 rounded-md">
              <header className="font-semibold text-xl">N5</header>
              <Progress className={"flex justify-between"} value={56}>
                <div>
                  <span className="mr-10 text-muted-foreground">
                    100/500 mastered
                  </span>
                  <ProgressValue />
                </div>
              </Progress>
            </div>
            <div className="border p-4 rounded-md">
              <header className="font-semibold text-xl">N5</header>
              <Progress className={"flex justify-between"} value={56}>
                <div>
                  <span className="mr-10 text-muted-foreground">
                    100/500 mastered
                  </span>
                  <ProgressValue />
                </div>
              </Progress>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default SelectDeckSection;
