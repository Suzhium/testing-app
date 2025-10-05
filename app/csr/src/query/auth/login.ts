import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { ILoginFormRequest, ILoginFormResponse } from "@/models";

export const useUserLoginMutation = () => {
  return useMutation({
    mutationFn: async (payload: ILoginFormRequest): Promise<ILoginFormResponse> => {
      return await userApiFetch<ILoginFormResponse>("/v1/user/login", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-user-login"],
  });
};
