import { useMutation } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetConfigResponse } from "@/models";

export const usePaymentGetConfigQuery = () => {
  return useMutation({
    mutationFn: async (country?: string) => {
      return await paymentApiFetch<IPaymentGetConfigResponse>(`/v1/external/config?country=${country ?? ""}`, {
        method: "GET",
      });
    },
    mutationKey: ["payment-get-payment-config"],
  });
};
