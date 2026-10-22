import type { User } from "@/types";
import axiosInstance from "./apiInstance";

export const signUp = async (user: User) => {
  const response = await axiosInstance.post("/auth/sign-up", {
    ...user,
  });

  return response.data;
};

export const signIn = async (credentials:{email:string, password:string}) => {
  const response = await axiosInstance.post("/auth/sign-in", {
    ...credentials,
  });

  return response.data;
};
