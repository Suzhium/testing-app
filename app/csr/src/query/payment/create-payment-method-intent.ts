import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCreatePaymentMethodIntentResponse } from "@/models";

export const usePaymentCreatePaymentMethodIntentMutation = () => {
  return useMutation({
    mutationFn: async (): Promise<IPaymentCreatePaymentMethodIntentResponse> => {
      return await paymentApiFetch<IPaymentCreatePaymentMethodIntentResponse>("/v1/external/payment-method", {
        method: "POST",
      });
    },
    mutationKey: ["payment-create-payment-method-intent"],
  });
};
