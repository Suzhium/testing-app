import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";

export const useUserLogoutMutation = () => {
  return useMutation({
    mutationFn: async (): Promise<void> => {
      return await userApiFetch("/v1/user/logout", {
        method: "POST",
      });
    },
    mutationKey: ["auth-user-logout"],
  });
};
