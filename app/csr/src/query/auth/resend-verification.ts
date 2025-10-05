import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";

export const useUserResendVerificationMutation = () => {
  return useMutation({
    mutationFn: async (payload: { email: string; type: string }) => {
      return await userApiFetch("/v1/user/resend-verification", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-resend-verification"],
  });
};
