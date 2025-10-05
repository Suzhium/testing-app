import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentShopPolicyResponse } from "@/models";

export const usePaymentGetShopPolicyQuery = () => {
  return useMutation({
    mutationFn: async (country?: string) => {
      return await paymentApiFetch<IPaymentShopPolicyResponse>(`/v1/external/shop-policy?country=${country ?? ""}`, {
        method: "GET",
      });
    },
    mutationKey: ["payment-get-shop-policy"],
  });
};
