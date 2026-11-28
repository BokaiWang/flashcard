import { getLearningActivity } from "@/apiServices/dashboard.apiServices";
import { useQuery } from "@tanstack/react-query";

const useLearningActivity = (startDate: Date) =>
  useQuery({
    queryKey: ["learningActivity", startDate.toISOString()],
    queryFn: () => getLearningActivity(startDate),
  });

export default useLearningActivity;
