import { Progress } from "@/components/ui/progress";
import useStudySessionStore from "@/store/studySessionStore";
import { isEmpty } from "@/helpers";
import { Button } from "../ui/button";
import { useNavigate } from "react-router";
import { routes } from "@/routes.constants";

const ProgressIndicator = () => {
  const navigate = useNavigate();
  const studyCardIndex = useStudySessionStore((state) => state.studyCardIndex);
  const studyCards = useStudySessionStore((state) => state.studyCards);
  const total = studyCards.length;
  const current = studyCardIndex + 1;
  const percentage = ((current / total) * 100).toFixed(1);
  const onCancel = () => navigate(routes.homePage);

  return (
    !isEmpty(studyCards) && (
      <>
        <div className="w-full flex justify-between items-center">
          <Button variant={"destructive"} onClick={onCancel}>
            Cancel
          </Button>
          <p>{`${current}/${total}`}</p>
          <p>{percentage}%</p>
        </div>
        <Progress
          className="[&_[data-slot=progress-indicator]]:bg-amber-200 dark:[&_[data-slot=progress-indicator]]:bg-primary"
          value={Number(percentage)}
        />
      </>
    )
  );
};

export default ProgressIndicator;
