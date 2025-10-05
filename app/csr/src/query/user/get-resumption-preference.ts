import { useQuery } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserGetMembershipResumptionResponse } from "@/models";

export const useUserGetMembershipResumptionPreferenceQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async () => {
      return await userApiFetch<IUserGetMembershipResumptionResponse>("/v1/user/membership/resumption-preference", {
        method: "GET",
      });
    },
    queryKey: ["user-get-membership-resumption-preference"],
    enabled: config?.enabled ?? false,
  });
};
