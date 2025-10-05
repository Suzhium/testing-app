import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { RegisterRequest, RegisterResponse } from "@/models";

export const useUserRegisterMutation = () => {
  return useMutation({
    mutationFn: async (payload: RegisterRequest): Promise<RegisterResponse> => {
      return await userApiFetch<RegisterResponse>("/v1/user/register", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-user-register"],
  });
};
