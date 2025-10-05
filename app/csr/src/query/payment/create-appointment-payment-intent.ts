import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCreateAppointmentPaymentIntentRequest, IPaymentCreateAppointmentPaymentIntentResponse } from "@/models";

export const usePaymentCreateAppointmentPaymentIntentMutation = () => {
  return useMutation({
    mutationFn: async (payload: IPaymentCreateAppointmentPaymentIntentRequest): Promise<IPaymentCreateAppointmentPaymentIntentResponse> => {
      return await paymentApiFetch<IPaymentCreateAppointmentPaymentIntentResponse>("/v1/external/appointment/checkout", {
        method: "POST",
        body: payload,
      });
    },
    mutationKey: ["payment-create-appointment-payment-intent"],
  });
};
