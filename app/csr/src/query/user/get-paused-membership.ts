import { useQuery } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserGetPausedMembershipResponseSchema } from "@/models";

export const useUserGetPausedMembershipQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async () => {
      return await userApiFetch<IUserGetPausedMembershipResponseSchema>("/v1/user/membership/paused", {
        method: "GET",
      });
    },
    queryKey: ["user-get-paused-membership"],
    enabled: config?.enabled ?? false,
  });
};
