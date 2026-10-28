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

interface Props {
  form: UseFormReturn<FormValues>;
}

const StudySessionSummary = ({ form }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Session summary</CardTitle>
      </CardHeader>
      <CardContent>
        <section>
          <div className="flex justify-between my-2">
            <Label>Deck</Label>
            <span>N5</span>
          </div>
          <Separator />
          <div className="flex justify-between my-2">
            <Label>Cards</Label>
            <span>10</span>
          </div>
          <Separator />
          <div className="flex justify-between my-2">
            <Label>Mode</Label>
            <span>Mixed practice</span>
          </div>
          <Separator />
          <div className="flex justify-between my-2">
            <Label>New:Reviewed</Label>
            <span>30%:70%</span>
          </div>
          <Separator />
        </section>
      </CardContent>
      <CardFooter>
        <Button>Start studying</Button>
      </CardFooter>
    </Card>
  );
};

export default StudySessionSummary;
