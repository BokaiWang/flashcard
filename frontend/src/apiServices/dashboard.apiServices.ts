import type { Dashboard, StudyActivity } from "@/types";
import axiosInstance from "./apiInstance";

export const getDashboardInfo = async () => {
  const response = await axiosInstance.get<Dashboard>(`/dashboard`);
  return response.data;
};

export const getLearningActivity = async (startDate: Date) => {
  const response = await axiosInstance.get<StudyActivity[]>(
    `/dashboard/learningActivity`,
    {
      params: { startDate: startDate.toISOString() },
    },
  );

  return response.data;
};
