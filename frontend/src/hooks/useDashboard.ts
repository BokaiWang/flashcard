import { getDashboardInfo } from "@/apiServices/dashboard.apiServices";
import { useQuery } from "@tanstack/react-query";

const useDashboard = () =>
  useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboardInfo,
  });

export default useDashboard;
