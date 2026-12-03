import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import type { UseFormReturn } from "react-hook-form";
import useDecks from "@/hooks/useDecks";
import { ModeValueTitleMap, type FormValues } from "@/data/studyPage.constants";
import { Mode } from "@/types";

interface Props {
  form: UseFormReturn<FormValues>;
  hasAccount: boolean;
}

const StudySessionSummary = ({ form, hasAccount }: Props) => {
  const { watch } = form;
  const { selectedDeck, cardCount, mode, ratio, dueOnly } = watch();
  const { data: userDecks } = useDecks();

  const selectedDeckDetails = userDecks?.find(({ id }) => id === selectedDeck);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Session summary</CardTitle>
      </CardHeader>
      <CardContent>
        <section>
          <div className="flex justify-between my-2">
            <Label>Deck</Label>
            <span>{selectedDeckDetails?.name}</span>
          </div>
          <Separator />
          <div className="flex justify-between my-2">
            <Label>Cards</Label>
            <span>{cardCount}</span>
          </div>
          <Separator />
          <div className="flex justify-between my-2">
            <Label>Mode</Label>
            <span>{ModeValueTitleMap.get(mode)}</span>
          </div>
          <Separator />
          {hasAccount && mode === Mode.REVIEW && dueOnly && (
            <>
              <div className="flex justify-between my-2">
                <Label>Review scope</Label>
                <span>Due cards only</span>
              </div>
              <Separator />
            </>
          )}
          {hasAccount && mode === Mode.MIXED && ratio !== undefined && (
            <>
              <div className="flex justify-between my-2">
                <Label>New : Reviewed</Label>
                <span>
                  {100 - ratio}% : {ratio}%
                </span>
              </div>
              <Separator />
            </>
          )}
        </section>
      </CardContent>
      <CardFooter className="justify-center">
        <Button type="submit">Start studying</Button>
      </CardFooter>
    </Card>
  );
};

export default StudySessionSummary;
