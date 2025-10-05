import { useQuery } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserGetMembershipResponse } from "@/models";

export const useUserGetMembershipQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async () => {
      return await userApiFetch<IUserGetMembershipResponse>("/v1/user/membership", {
        method: "GET",
      });
    },
    queryKey: ["user-get-user-membership"],
    enabled: config?.enabled ?? false,
  });
};
