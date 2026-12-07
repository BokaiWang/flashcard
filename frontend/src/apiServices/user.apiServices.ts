import type { AccountProfile, SignUpInput, User } from "@/types";
import axiosInstance from "./apiInstance";

export const signUp = async (user: SignUpInput) => {
  const response = await axiosInstance.post<User>("/auth/sign-up", {
    ...user,
  });

  return response.data;
};

export const signIn = async (credentials: {
  email: string;
  password: string;
}) => {
  const response = await axiosInstance.post<User>("/auth/sign-in", {
    ...credentials,
  });

  return response.data;
};

export const resendVerificationEmail = async (
  credentials: Pick<SignUpInput, "email" | "password">,
) => {
  await axiosInstance.post(
    "/auth/resend-verification-with-password",
    credentials,
  );
};

export const requestPasswordReset = async (email: string) => {
  await axiosInstance.post("/auth/password/forgot", { email });
};

export const signOut = async () => {
  const response = await axiosInstance.post("/auth/sign-out");
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axiosInstance.get<User | null>(
    "/users/current-user",
  );

  return response.data;
};

export const updateAccountProfile = async (
  userId: string,
  profile: Omit<AccountProfile, "id">,
) => {
  const response = await axiosInstance.patch<User>(
    `/users/${userId}`,
    profile,
  );

  return response.data;
};
