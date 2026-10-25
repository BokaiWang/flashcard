import { getCurrentUser } from "@/apiServices/user.apiServices";
import type { User } from "@/types";
import { useQuery } from "@tanstack/react-query";

export const useCurrentUser = () => {
  return useQuery<User>({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};
