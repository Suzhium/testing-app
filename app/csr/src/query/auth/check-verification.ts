import { userApiFetch } from "@/lib/api-fetch";
import type { CheckVerificationResponse } from "@/models";
import { useMutation } from "@tanstack/react-query";

export const useUserCheckVerificationMutation = () => {
  return useMutation({
    mutationFn: async (payload: { email: string; token: string }): Promise<CheckVerificationResponse> => {
      return await userApiFetch<CheckVerificationResponse>("/v1/user/register/check-session", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-check-verification"],
  });
};
