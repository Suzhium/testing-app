import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserSetMembershipPreferenceRequest, IUserSetMembershipPreferenceResponse } from "@/models";

export const useUserPutMembershipResumptionPreferenceMutation = () => {
  return useMutation({
    mutationFn: async (payload: IUserSetMembershipPreferenceRequest): Promise<IUserSetMembershipPreferenceResponse> => {
      return await userApiFetch<IUserSetMembershipPreferenceResponse>("/v1/user/membership/resumption-preference", {
        method: "PUT",
        body: payload,
      });
    },
    mutationKey: ["user-put-membership-resumption-preference"],
  });
};
