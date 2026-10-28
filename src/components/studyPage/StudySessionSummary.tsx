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
import type { FormValues } from "@/pages/StudyPage";
import type { UseFormReturn } from "react-hook-form";
import useDecks from "@/hooks/useDecks";
import useCurrentUser from "@/hooks/useCurrentUser";
import { ModeValueTitleMap } from "@/data/studyPage.constants";
import { Mode } from "@/types";
import { isEmpty } from "@/helpers";

interface Props {
  form: UseFormReturn<FormValues>;
}

const StudySessionSummary = ({ form }: Props) => {
  const { watch } = form;
  const { selectedDeck, cardCount, mode, ratio } = watch();
  const { data: user } = useCurrentUser();
  const { data: userDecks } = useDecks(user?.id as string);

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
          {mode === Mode.MIXED && !isEmpty(ratio) && (
            <>
              <div className="flex justify-between my-2">
                <Label>New : Reviewed</Label>
                <span>
                  {100 - ratio!}% : {ratio}%
                </span>
              </div>
              <Separator />
            </>
          )}
        </section>
      </CardContent>
      <CardFooter>
        <Button>Start studying</Button>
      </CardFooter>
    </Card>
  );
};

export default StudySessionSummary;
