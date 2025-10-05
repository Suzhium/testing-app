import { useQuery } from "@tanstack/react-query";

import { paymentApiFetch } from "@/lib/api-fetch";
import type { IPaymentGetProductFiltersResponse } from "@/models";

export const usePaymentGetProductFiltersQuery = (config?: Partial<{ enabled: boolean }>) => {
  return useQuery({
    queryFn: async (): Promise<IPaymentGetProductFiltersResponse> => {
      const url = "/v1/external/product/filters";

      return await paymentApiFetch<IPaymentGetProductFiltersResponse>(url, {
        method: "GET",
      });
    },
    queryKey: ["payment-get-product-filters"],
    enabled: config?.enabled ?? false,
  });
};
