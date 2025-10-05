import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCreatePaymentIntentRequest, IPaymentCreatePaymentIntentResponse } from "@/models";

export const usePaymentCreatePaymentIntentMutation = () => {
  return useMutation({
    mutationFn: async (payload: IPaymentCreatePaymentIntentRequest): Promise<IPaymentCreatePaymentIntentResponse> => {
      return await paymentApiFetch<IPaymentCreatePaymentIntentResponse>("/v1/external/cart/current/checkout", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-create-payment-intent"],
  });
};
