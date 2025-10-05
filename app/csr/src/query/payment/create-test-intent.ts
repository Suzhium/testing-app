import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCreateTestPaymentIntentRequest, IPaymentCreateTestPaymentIntentResponse } from "@/models";

export const usePaymentCreateTestPaymentIntentMutation = () => {
  return useMutation({
    mutationFn: async (payload: IPaymentCreateTestPaymentIntentRequest): Promise<IPaymentCreateTestPaymentIntentResponse> => {
      return await paymentApiFetch<IPaymentCreateTestPaymentIntentResponse>("/v1/external/test/checkout", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-create-test-payment-intent"],
  });
};
