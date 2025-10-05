import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserPostMembershipCancellationRequest, IUserPostMembershipCancellationResponse } from "@/models";

export const useUserCreateMembershipCancellationMutation = () => {
  return useMutation({
    mutationFn: async (payload: IUserPostMembershipCancellationRequest): Promise<IUserPostMembershipCancellationResponse> => {
      return await userApiFetch<IUserPostMembershipCancellationResponse>("/v1/user/membership/cancellation", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["user-create-membership-cancellation"],
  });
};
