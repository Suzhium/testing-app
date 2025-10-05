import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserPostCorporateClaimRequest, IUserPostCorporateClaimResponse } from "@/models";

export const useUserPostCorporateClaimMutation = () => {
  return useMutation({
    mutationFn: async (payload: IUserPostCorporateClaimRequest): Promise<IUserPostCorporateClaimResponse> => {
      return await userApiFetch<IUserPostCorporateClaimResponse>("/v1/user/corporate/claim", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["user-post-corporate-claim"],
  });
};
