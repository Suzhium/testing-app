import { useQuery } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetCurrentCartResponse } from "@/models";

export const usePaymentGetCurrentCartQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async () => {
      return await paymentApiFetch<IPaymentGetCurrentCartResponse>("/v1/external/cart/current", {
        method: "GET",
      });
    },
    queryKey: ["payment-get-current-cart"],
    enabled: config?.enabled ?? false,
  });
};
