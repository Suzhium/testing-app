import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IChangePassword } from "@/models";

export const useChangePassword = () => {
  return useMutation({
    mutationFn: async (payload: IChangePassword) => {
      return await userApiFetch<IChangePassword>("/v1/user/change-password", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-change-password"],
  });
};
