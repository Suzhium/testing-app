import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCreateSubscriptionIntentRequest, IPaymentCreateSubscriptionIntentResponse } from "@/models";

export const usePaymentCreateSubscriptionIntentMutation = () => {
  return useMutation({
    mutationFn: async (payload: IPaymentCreateSubscriptionIntentRequest): Promise<IPaymentCreateSubscriptionIntentResponse> => {
      return await paymentApiFetch<IPaymentCreateSubscriptionIntentResponse>("/v1/external/subscription", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-create-subscription-intent"],
  });
};
