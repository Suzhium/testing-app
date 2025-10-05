import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";

export const useDeleteAccount = () => {
  return useMutation({
    mutationFn: async (payload: { password: string }) => {
      return await userApiFetch("/v1/user/delete-account", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-delete-account"],
  });
};
