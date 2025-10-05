import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserPutResumePausedMembershipResponseSchema } from "@/models";

export const useUserPutResumePausedMembershipQuery = () => {
  return useMutation({
    mutationFn: async (): Promise<IUserPutResumePausedMembershipResponseSchema> => {
      return await userApiFetch<IUserPutResumePausedMembershipResponseSchema>("/v1/user/membership/resume", {
        method: "PUT",
      });
    },
    mutationKey: ["user-put-resume-paused-membership"],
  });
};
