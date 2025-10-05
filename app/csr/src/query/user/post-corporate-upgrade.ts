import { useMutation } from "@tanstack/react-query";

import { userApiFetch } from "@/lib/api-fetch";
import type { IUserPostUpgradeToCorporateRequest, IUserPostUpgradeToCorporateResponse } from "@/models";

export const useUserPostCorporateUpgradeMutation = () => {
  return useMutation({
    mutationFn: async (payload: IUserPostUpgradeToCorporateRequest): Promise<IUserPostUpgradeToCorporateResponse> => {
      return await userApiFetch<IUserPostUpgradeToCorporateResponse>("/v1/user/corporate/upgrade", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["user-post-corporate-upgrade"],
  });
};
