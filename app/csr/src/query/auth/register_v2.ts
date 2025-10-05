import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { RegisterRequestSchema, RegisterResponseSchema } from "@/models";

export const useUserRegisterV2Mutation = () => {
  return useMutation({
    mutationFn: async (payload: RegisterRequestSchema): Promise<RegisterResponseSchema> => {
      return await userApiFetch<RegisterResponseSchema>("/v2/user/register", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-user-register-v2"],
  });
};
