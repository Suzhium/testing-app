import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentUpdatePaymentMethodRequest, IPaymentUpdatePaymentMethodResponse } from "@/models";

export const usePaymentUpdatePaymentMethodMutation = () => {
  return useMutation({
    mutationFn: async (payload: IPaymentUpdatePaymentMethodRequest): Promise<IPaymentUpdatePaymentMethodResponse> => {
      return await paymentApiFetch<IPaymentUpdatePaymentMethodResponse>(`/v1/external/subscription/${payload.subscription_id}/payment-method`, {
        method: "PUT",
        body: {
          payment_method_id: payload.payment_method_id,
        },
      });
    },
    mutationKey: ["payment-update-subsription-payment-method"],
  });
};
