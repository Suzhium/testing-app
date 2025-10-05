import { useQuery } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetPaymentMethodsResponse } from "@/models";

export const usePaymentGetPaymentMethodsQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async () => {
      return await paymentApiFetch<IPaymentGetPaymentMethodsResponse>("/v1/external/payment-method", {
        method: "GET",
      });
    },
    queryKey: ["payment-get-payment-methods"],
    enabled: config?.enabled ?? false,
  });
};
