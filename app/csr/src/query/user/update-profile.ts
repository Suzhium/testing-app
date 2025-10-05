import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { UserUpdateProfileRequest } from "@/models";

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: async (payload: Partial<UserUpdateProfileRequest>) => {
      return await userApiFetch("v1/user/profile", {
        method: "PATCH",
        body: payload,
      });
    },
    mutationKey: ["update-profile"],
  });
};
