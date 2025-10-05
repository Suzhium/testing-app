import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCancelSubscriptionResponse } from "@/models";

export const usePaymentCancelSubscriptionMutation = () => {
  return useMutation({
    mutationFn: async (subscriptionID: string): Promise<IPaymentCancelSubscriptionResponse> => {
      return await paymentApiFetch<IPaymentCancelSubscriptionResponse>(`/v1/external/subscription/${subscriptionID}`, {
        method: "DELETE",
      });
    },
    mutationKey: ["payment-cancel-subscription"],
  });
};
