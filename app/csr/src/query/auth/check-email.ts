import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";

export const useUserCheckEmailMutation = () => {
  return useMutation({
    mutationFn: async (payload: { email: string; browser_id: string }) => {
      return await userApiFetch("/v1/user/check-email", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["auth-check-email"],
  });
};
