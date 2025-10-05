import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentCheckAppointmentPriceResponse } from "@/models";

export const useCheckAppointmentPrice = () => {
  return useMutation({
    mutationFn: async () => {
      return await paymentApiFetch<IPaymentCheckAppointmentPriceResponse>("/v1/external/appointment/check-price", {
        method: "GET",
      });
    },
    mutationKey: ["check-appointment-price"],
  });
};
