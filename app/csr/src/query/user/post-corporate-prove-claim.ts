import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserPostCorporateProveClaimRequest, IUserPostCorporateProveClaimResponse } from "@/models";

export const useUserPostCorporateProveClaimMutation = () => {
  return useMutation({
    mutationFn: async (payload: IUserPostCorporateProveClaimRequest): Promise<IUserPostCorporateProveClaimResponse> => {
      return await userApiFetch<IUserPostCorporateProveClaimResponse>("/v1/user/corporate/prove", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["user-post-corporate-prove-claim"],
  });
};
