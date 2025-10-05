import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IForgotPassword } from "@/models";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async (payload: IForgotPassword) => {
      return await userApiFetch<IForgotPassword>("/v1/user/forgot-password", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-forgot-password"],
  });
};
