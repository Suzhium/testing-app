import { userApiFetch } from "@/lib/api-fetch";
import type { IValidateSSOSchema } from "@/models";
import { useMutation } from "@tanstack/react-query";

export const useValidateSso = () => {
  return useMutation({
    mutationFn: async (payload: { sso: string; token: string }) => {
      return await userApiFetch<IValidateSSOSchema>("/v1/user/auth/sso/validate", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-validate-sso"],
  });
};
