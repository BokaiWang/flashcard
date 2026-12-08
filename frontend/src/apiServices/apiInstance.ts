import useSignInDialog from "@/store/signInDialogStore";
import axios, { isAxiosError } from "axios";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL?.trim() ||
  (import.meta.env.DEV ? "http://localhost:4000/api" : "/api");

const axiosInstance = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

export const isMissingCredentials = (error: unknown) =>
  isAxiosError<{ errorCode?: string }>(error) &&
  error.response?.status === 401 &&
  error.response.data?.errorCode === "missing_credentials";

axiosInstance.interceptors.response.use(undefined, (error: unknown) => {
  if (isMissingCredentials(error)) useSignInDialog.getState().setOpen(true);
  return Promise.reject(error);
});

export default axiosInstance;
