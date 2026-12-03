import type { AccountProfile, User } from "@/types";
import axiosInstance from "./apiInstance";

export const signUp = async (user: Omit<User, "id">) => {
  const response = await axiosInstance.post("/auth/sign-up", {
    ...user,
  });

  return response.data;
};

export const signIn = async (credentials: {
  email: string;
  password: string;
}) => {
  const response = await axiosInstance.post("/auth/sign-in", {
    ...credentials,
  });

  return response.data;
};

export const signOut = async () => {
  const response = await axiosInstance.post("/auth/sign-out");
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axiosInstance.get<AccountProfile | null>(
    "/users/current-user",
  );

  return response.data;
};

export const updateAccountProfile = async (
  userId: string,
  profile: Omit<AccountProfile, "id">,
) => {
  const response = await axiosInstance.patch<AccountProfile>(
    `/users/${userId}`,
    profile,
  );

  return response.data;
};
