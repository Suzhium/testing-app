import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { ILoginFormResponse, LoginV2Request } from "@/models";

export const useUserLoginV2Mutation = () => {
  return useMutation({
    mutationFn: async (payload: Partial<LoginV2Request>): Promise<ILoginFormResponse> => {
      return await userApiFetch<ILoginFormResponse>("/v2/user/login", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-user-login-v2"],
  });
};
