import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { resetPassword } from "@/models";

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async (payload: resetPassword) => {
      return await userApiFetch<resetPassword>("/v1/user/reset-password", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-reset-password"],
  });
};
