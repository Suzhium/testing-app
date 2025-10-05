import { useQuery } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserGetProfileResponse } from "@/models";

export const useUserGetProfileQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async () => {
      return await userApiFetch<IUserGetProfileResponse>("/v1/user/profile", {
        method: "GET",
      });
    },
    queryKey: ["user-get-user-profile"],
    enabled: config?.enabled ?? false,
  });
};
