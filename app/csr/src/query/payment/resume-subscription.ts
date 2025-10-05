import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentResumeSubscriptionResponse } from "@/models";

export const usePaymentResumeSubscriptionMutation = () => {
  return useMutation({
    mutationFn: async (subscriptionID: string): Promise<IPaymentResumeSubscriptionResponse> => {
      return await paymentApiFetch<IPaymentResumeSubscriptionResponse>(`/v1/external/subscription/${subscriptionID}/resume`, {
        method: "PUT",
      });
    },
    mutationKey: ["payment-resume-subscription"],
  });
};
