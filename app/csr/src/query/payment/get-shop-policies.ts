import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentShopPoliciesResponse } from "@/models";

export const usePaymentGetShopPoliciesQuery = () => {
  return useMutation({
    mutationFn: async () => {
      return await paymentApiFetch<IPaymentShopPoliciesResponse>("/v1/external/shop-policies", {
        method: "GET",
      });
    },
    mutationKey: ["payment-get-shop-policies"],
  });
};
