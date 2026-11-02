import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { routes } from "@/routes.constants";
import { useNavigate } from "react-router";
import useStudySettingsStore from "@/store/studySettingsStore";
import { useShallow } from "zustand/react/shallow";
import {
  studySettingsActionSelector,
  studySettingsPropertySelector,
} from "@/selector/studySettings.selectors";
import type { PropsWithChildren } from "react";
import { Mode } from "@/types";

interface Props {
  deckName: string;
}

const NoReviewCard = ({ deckName }: PropsWithChildren<Props>) => {
  const { resetStudySettings } = useStudySettingsStore(
    useShallow(studySettingsActionSelector),
  );
  const { mode } = useStudySettingsStore(
    useShallow(studySettingsPropertySelector),
  );
  const navigate = useNavigate();
  const onBackToStudySettings = () => {
    resetStudySettings();
    navigate(routes.homePage);
  };
  return (
    <Card className="bg-amber-100 dark:bg-slate-950 flex flex-col w-full h-full">
      <CardHeader>
        <CardTitle className="text-2xl m-auto">{deckName}</CardTitle>
      </CardHeader>
      <CardContent className="text-4xl flex flex-col justify-center items-center gap-5 h-full mb-20">
        <div className="flex flex-col gap-3 justify-center items-center w-full py-6">
          {mode === Mode.NEW ? (
            <p>You have learned all the words in the deck!</p>
          ) : (
            <p>
              Whoa! You have nothing to review~ Try learning a few words first!
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-around">
        <Button onClick={onBackToStudySettings}>Back to Study Settings</Button>
      </CardFooter>
    </Card>
  );
};

export default NoReviewCard;
