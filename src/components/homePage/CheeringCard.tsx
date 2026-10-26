import { Lightbulb } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const CheeringCard = () => {
  return (
    <Card className="bg-violet-100">
      <CardContent className="flex flex-row">
        <div className="bg-violet-200 rounded-full p-3">
          <Lightbulb className="text-violet-500" />
        </div>
        <div>
          <p className="text-xl">Small steps, big progress</p>
          <p className="text-muted-foreground">
            Reviewing a few words consistently helps strengthen long-term
            retention
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CheeringCard;
