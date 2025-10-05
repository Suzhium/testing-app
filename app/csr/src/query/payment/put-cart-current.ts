import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentPutCurrentCartRequest, IPaymentPutCurrentCartResponse } from "@/models";

export const usePaymentPutCurrentCartQuery = () => {
  return useMutation({
    mutationFn: async (payload: IPaymentPutCurrentCartRequest): Promise<IPaymentPutCurrentCartResponse> => {
      return await paymentApiFetch<IPaymentPutCurrentCartResponse>("/v1/external/cart/current", {
        method: "PUT",
        body: payload,
      });
    },
    mutationKey: ["payment-put-current-cart"],
  });
};
