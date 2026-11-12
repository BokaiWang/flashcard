import type { Dashboard } from "@/types";
import axiosInstance from "./apiInstance";

export const getDashboardInfo = async () => {
  const response = await axiosInstance.get<Dashboard>(`/dashboard`);
  return response.data;
};
