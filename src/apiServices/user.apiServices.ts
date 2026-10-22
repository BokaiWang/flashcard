import type { User } from "@/types";
import axiosInstance from "./apiInstance";

export const signUp = async (user: User) => {
  const response = await axiosInstance.post("/auth/sign-up", {
    ...user,
  });

  return response.data;
};
